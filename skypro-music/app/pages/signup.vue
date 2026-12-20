<script setup>
definePageMeta({
  layout: 'auth',
})

useHead({ title: 'Skypro.Music — Регистрация' })

const auth = useAuth()

const username = ref('')
const email = ref('')
const password = ref('')

const validationErrors = reactive({ username: '', email: '', password: '' })
const serverError = ref('')

function validate() {
  validationErrors.username = ''
  validationErrors.email = ''
  validationErrors.password = ''
  serverError.value = ''

  if (!username.value.trim()) {
    validationErrors.username = 'Укажите имя'
  }

  if (!email.value.trim()) {
    validationErrors.email = 'Укажite почту'
  } else if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    validationErrors.email = 'Некорректный формат почты'
  }

  if (!password.value) {
    validationErrors.password = 'Укажите пароль'
  } else if (password.value.length < 8) {
    validationErrors.password = 'Пароль должен быть не короче 8 символов'
  }

  return !validationErrors.username && !validationErrors.email && !validationErrors.password
}

async function onSubmit() {
  if (!validate()) return

  try {
    await auth.signup(email.value.trim(), password.value, username.value.trim())
    navigateTo('/')
  } catch (err) {
    console.error('Ошибка запроса:', err)
    const status = err?.status ?? err?.statusCode ?? err?.response?.status
    if (status === 401) {
      serverError.value = 'Пользователь с такой почтой и паролем не найден'
    } else if (status === 400) {
      const d = err?.data ?? {}
      serverError.value =
        d.email?.[0] ?? d.username?.[0] ?? d.password?.[0] ?? d.detail ?? 'Проверьте правильность данных'
    } else if (status === 403) {
      serverError.value = err?.data?.detail ?? 'Пользователь с такой почтой уже существует'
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
  <div class="main__centerblock centerblock signup">
    <h2 class="centerblock__h2">Регистрация</h2>

    <form class="signup__form" novalidate @submit.prevent="onSubmit">
      <label class="signup__field" for="signup-username">
        <input
          id="signup-username"
          v-model="username"
          name="username"
          type="text"
          placeholder="Имя"
          autocomplete="name"
          :class="{ signup__input_error: validationErrors.username }"
        />
        <span v-if="validationErrors.username" class="signup__error">
          {{ validationErrors.username }}
        </span>
      </label>

      <label class="signup__field" for="signup-email">
        <input
          id="signup-email"
          v-model="email"
          name="email"
          type="email"
          placeholder="Почta"
          autocomplete="email"
          :class="{ signup__input_error: validationErrors.email }"
        />
        <span v-if="validationErrors.email" class="signup__error">
          {{ validationErrors.email }}
        </span>
      </label>

      <label class="signup__field" for="signup-password">
        <input
          id="signup-password"
          v-model="password"
          name="password"
          type="password"
          placeholder="Пароль"
          autocomplete="new-password"
          :class="{ signup__input_error: validationErrors.password }"
        />
        <span v-if="validationErrors.password" class="signup__error">
          {{ validationErrors.password }}
        </span>
      </label>

      <p v-if="serverError" class="signup__error signup__error_server">
        {{ serverError }}
      </p>

      <button class="signup__button" type="submit">Зарегистрироваться</button>

      <p class="signup__hint">
        Уже есть аккаунт? <NuxtLink to="/signin">Войдите</NuxtLink>
      </p>
    </form>
  </div>
</template>


<style scoped>
.signup__form {
  max-width: 320px;
  margin: 40px auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.signup__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.signup__form input {
  background-color: #313131;
  border: 1px solid #313131;
  border-radius: 8px;
  padding: 12px 16px;
  color: #ffffff;
  outline: none;
}

.signup__form input:focus {
  border-color: #b672ff;
}

.signup__input_error {
  border-color: #ff4d4d;
}

.signup__error {
  color: #ff4d4d;
  font-size: 13px;
}

.signup__error_server {
  font-size: 14px;
}

.signup__button {
  background-color: #b672ff;
  border: none;
  border-radius: 8px;
  padding: 12px;
  color: #ffffff;
  cursor: pointer;
}

.signup__hint {
  color: #ffffff;
  opacity: 0.6;
}

.signup__hint a {
  color: #b672ff;
}
</style>
