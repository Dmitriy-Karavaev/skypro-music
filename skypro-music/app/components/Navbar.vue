<script setup>
const menuOpen = ref(false)
</script>

<template>
  <nav class="main__nav nav">
    <div class="nav__logo logo">
      <img class="logo__image" src="/img/logo.png" alt="Логотип" />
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
          <NuxtLink to="/my-playlist" class="menu__link">Мой плейлист</NuxtLink>
        </li>
        <li class="menu__item">
          <NuxtLink to="/signin" class="menu__link">Войти</NuxtLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped></style>
