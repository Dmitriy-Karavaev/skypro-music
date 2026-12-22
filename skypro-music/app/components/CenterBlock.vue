<script setup>
const searchQuery = ref('');
</script>

<template>
  <div class="main__centerblock centerblock">
    <div class="centerblock__search search">
      <svg class="search__svg">
        <use xlink:href="/img/icon/sprite.svg#icon-search" />
      </svg>
      <input v-model="searchQuery" class="search__text" type="search" placeholder="Поиск" name="search">
    </div>
    <h2 class="centerblock__h2">Треки</h2>
    <FilterControls />
    <PlayList :search-query="searchQuery" />
  </div>
</template>