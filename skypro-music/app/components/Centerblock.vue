<script setup>
import FilterControls from './FilterControls.vue'
import Playlist from './Playlist.vue'
</script>

<template>
  <div class="main__centerblock centerblock">
    <div class="centerblock__search search">
      <svg class="search__svg">
        <use xlink:href="/img/icon/sprite.svg#icon-search"></use>
      </svg>
      <input
        class="search__text"
        type="search"
        placeholder="Поиск"
        name="search"
      />
    </div>
    <h2 class="centerblock__h2">Треки</h2>
    <FilterControls />
    <Playlist />
  </div>
</template>

<style scoped>
</style>
