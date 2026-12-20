<script setup>
definePageMeta({
  layout: 'auth',
})

useHead({ title: 'Skypro.Music — Вход' })

const auth = useAuth()

const email = ref('')
const password = ref('')

// ошибки: поле → текст ошибки, если пусто — ошибки нет
const validationErrors = reactive({ email: '', password: '' })

// ошибка от сервера (неверный логин/пароль, сервер недоступен)
const serverError = ref('')

function validate() {
  validationErrors.email = ''
  validationErrors.password = ''
  serverError.value = ''

  if (!email.value.trim()) {
    validationErrors.email = 'Укажите почту'
  } else if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    validationErrors.email = 'Некорректный формат почты'
  }

  if (!password.value) {
    validationErrors.password = 'Укажите пароль'
  } else if (password.value.length < 8) {
    validationErrors.password = 'Пароль должен быть не короче 8 символов'
  }

  return !validationErrors.email && !validationErrors.password
}

async function onSubmit() {
  if (!validate()) return

  try {
    await auth.login(email.value.trim(), password.value)
    navigateTo('/')
  } catch (err) {
    console.error('Ошибка запроса:', err)
    const status = err?.status ?? err?.statusCode ?? err?.response?.status
    if (status === 401) {
      serverError.value = 'Пользователь с такой почтой и паролем не найден'
    } else if (status === 400) {
      serverError.value = err?.data?.detail ?? 'Проверьте правильность данных'
    } else {
      showError(
        createError({
          statusCode: 503,
          statusMessage: 'Сервер не отвечает. Попробуйте позже',
        })
      )
    }
  }
}
</script>

<template>
  <div class="main__centerblock centerblock signin">
    <h2 class="centerblock__h2">Вход</h2>

    <form class="signin__form" novalidate @submit.prevent="onSubmit">
      <label class="signin__field" for="signin-email">
        <input
          id="signin-email"
          v-model="email"
          name="email"
          type="email"
          placeholder="Почта"
          autocomplete="email"
          :class="{ signin__input_error: validationErrors.email }"
        />
        <span v-if="validationErrors.email" class="signin__error">
          {{ validationErrors.email }}
        </span>
      </label>

      <label class="signin__field" for="signin-password">
        <input
          id="signin-password"
          v-model="password"
          name="password"
          type="password"
          placeholder="Пароль"
          autocomplete="current-password"
          :class="{ signin__input_error: validationErrors.password }"
        />
        <span v-if="validationErrors.password" class="signin__error">
          {{ validationErrors.password }}
        </span>
      </label>

      <p v-if="serverError" class="signin__error signin__error_server">
        {{ serverError }}
      </p>

      <button class="signin__button" type="submit">
        Войти
      </button>

      <p class="signin__hint">
        Ещё нет аккаунта? <NuxtLink to="/signup">Зарегистрируйтесь</NuxtLink>
      </p>
    </form>
  </div>
</template>

<style scoped>
.signin__form {
  max-width: 320px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.signin__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.signin__form input {
  background-color: #313131;
  border: 1px solid #313131;
  border-radius: 8px;
  padding: 12px 16px;
  color: #ffffff;
  outline: none;
}

.signin__form input:focus {
  border-color: #b672ff;
}

.signin__input_error {
  border-color: #ff4d4d;
}

.signin__error {
  color: #ff4d4d;
  font-size: 13px;
}

.signin__error_server {
  font-size: 14px;
}

.signin__button {
  background-color: #b672ff;
  border: none;
  border-radius: 8px;
  padding: 12px;
  color: #ffffff;
  cursor: pointer;
}

.signin__button:disabled {
  opacity: 0.6;
  cursor: wait;
}

.signin__hint {
  color: #ffffff;
  opacity: 0.6;
}

.signin__hint a {
  color: #b672ff;
}
</style>
