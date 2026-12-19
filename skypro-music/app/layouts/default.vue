<script setup>
useHead({
  title: 'Skypro.Music',
  meta: [
    { name: 'description', content: 'Музыкальный сервис Skypro.Music' },
  ],
})

// деструктурируем: refs верхнего уровня Vue разворачивает в шаблоне сам
const { isAuthenticated, logout } = useAuth()
const menuOpen = ref(false)
</script>

<template>
  <div class="wrapper">
    <div class="container">
      <main class="main">
        <nav class="main__nav nav">
          <div class="nav__logo logo">
            <NuxtImg class="logo__image" src="/img/logo.png" alt="Логотип" width="113" height="17" placeholder />
          </div>
          <div class="nav__burger burger" @click="menuOpen = !menuOpen">
            <span class="burger__line"></span>
            <span class="burger__line"></span>
            <span class="burger__line"></span>
          </div>
          <div v-show="menuOpen" class="nav__menu menu">
            <ul class="menu__list">
              <li class="menu__item">
                <NuxtLink to="/" class="menu__link">Главное</NuxtLink>
              </li>
              <li class="menu__item">
                <NuxtLink to="/favorites" class="menu__link">Мой плейлист</NuxtLink>
              </li>
              <li class="menu__item">
                <ClientOnly>
                  <NuxtLink v-if="!isAuthenticated" to="/signin" class="menu__link">
                    Войти
                  </NuxtLink>
                  <button v-else class="menu__link menu__link_button" @click="logout">
                    Выйти
                  </button>
                  <template #fallback>
                    <NuxtLink to="/signin" class="menu__link">Войти</NuxtLink>
                  </template>
                </ClientOnly>
              </li>
            </ul>
          </div>
        </nav>

        <div class="main__centerblock">
          <slot />
        </div>

        <Sidebar />
      </main>

      <PlayerBar />
    </div>
  </div>
</template>

<style scoped>
.menu__link_button {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font: inherit;
  color: inherit;
  text-align: left;
}
</style>
