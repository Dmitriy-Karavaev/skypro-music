<script setup>
const { user, isAuthenticated, logout } = useAuth()
</script>

<template>
  <div class="main__sidebar sidebar">
    <div class="sidebar__personal">
      <ClientOnly>
        <NuxtLink v-if="!isAuthenticated" to="/signin" class="sidebar__personal-name">
          Войти
        </NuxtLink>
        <template v-else>
          <p class="sidebar__personal-name">{{ user?.username }}</p>
          <button class="sidebar__icon sidebar__icon_button" aria-label="Выйти" @click="logout">
            <svg>
              <use xlink:href="/img/icon/sprite.svg#logout"></use>
            </svg>
          </button>
        </template>
        <template #fallback>
          <NuxtLink to="/signin" class="sidebar__personal-name">Войти</NuxtLink>
        </template>
      </ClientOnly>
    </div>
    <div class="sidebar__block">
      <div class="sidebar__list">
        <div class="sidebar__item">
          <a class="sidebar__link" href="#">
            <NuxtImg class="sidebar__img" src="/img/playlist01.png" alt="Плейлист дня" width="250" height="150"
              loading="lazy" placeholder />
          </a>
        </div>
        <div class="sidebar__item">
          <a class="sidebar__link" href="#">
            <NuxtImg class="sidebar__img" src="/img/playlist02.png" alt="Плейлист дня" width="250" height="150"
              loading="lazy" placeholder />
          </a>
        </div>
        <div class="sidebar__item">
          <a class="sidebar__link" href="#">
            <NuxtImg class="sidebar__img" src="/img/playlist03.png" alt="Плейлист дня" width="250" height="150"
              loading="lazy" placeholder />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sidebar__icon_button {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: block;
}

.sidebar__personal-name {
  text-decoration: none;
}
</style>
