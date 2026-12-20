<script setup>
const props = defineProps({
  error: {
    type: Object,
    default: null,
  },
})

// кнопка «На главную» — чистим ошибку и уводим на главную
function goHome() {
  clearError({ redirect: '/' })
}

// человеческий текст вместо технического
const title = computed(() => {
  if (props.error?.statusCode === 404) return 'Страница не найдена'
  if (props.error?.statusCode === 401) return 'Не авторизован'
  return 'Что-то пошло не так'
})

const message = computed(
  () =>
    props.error?.statusMessage ||
    'Попробуйте обновить страницу или вернуться на главную'
)
</script>

<template>
  <div class="error-page">
    <div class="error-page__content">
      <h1 class="error-page__code">{{ error?.statusCode ?? 500 }}</h1>
      <p class="error-page__title">{{ title }}</p>
      <p class="error-page__text">{{ message }}</p>
      <button class="error-page__button _btn-text" @click="goHome">
        На главную
      </button>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #000000;
  color: #ffffff;
}

.error-page__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  text-align: center;
}

.error-page__code {
  margin: 0;
  font-size: 120px;
  line-height: 1;
}

.error-page__title {
  margin: 0;
  font-size: 32px;
  font-weight: 600;
}

.error-page__text {
  margin: 0;
  color: #b672ff;
}

.error-page__button {
  margin-top: 16px;
  padding: 12px 32px;
  border: 1px solid #ffffff;
  border-radius: 32px;
  cursor: pointer;
  background: transparent;
  color: #ffffff;
}

.error-page__button:hover {
  color: #b672ff;
  border-color: #b672ff;
}
</style>
