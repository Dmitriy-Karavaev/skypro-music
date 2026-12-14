<script setup>
const { tracks } = useTracks()

const activeFilter = ref(null)

const authors = computed(() =>
  [...new Set(tracks.value.map((t) => t.author))].filter(Boolean).sort()
)

const years = computed(() =>
  [...new Set(tracks.value.map((t) => new Date(t.release_date).getFullYear()))]
    .filter((y) => !Number.isNaN(y))
    .sort((a, b) => b - a)
)

const genres = computed(() =>
  [...new Set(tracks.value.flatMap((t) => t.genre ?? []))]
    .filter(Boolean)
    .sort()
)

function toggleFilter(name) {
  activeFilter.value = activeFilter.value === name ? null : name
}
</script>

<template>
  <div class="centerblock__filter filter">
    <div class="filter__title">Искать по:</div>
    <div class="filter__button button-author _btn-text" @click="toggleFilter('author')">
      исполнителю
      <div class="filter__popup" v-show="activeFilter === 'author'">
        <ul class="filter__list">
          <li v-for="author in authors" :key="author" class="filter__item">{{ author }}</li>
        </ul>
      </div>
    </div>
    <div class="filter__button button-year _btn-text" @click="toggleFilter('year')">
      году выпуска
      <div class="filter__popup" v-show="activeFilter === 'year'">
        <ul class="filter__list">
          <li v-for="year in years" :key="year" class="filter__item">{{ year }}</li>
        </ul>
      </div>
    </div>
    <div class="filter__button button-genre _btn-text" @click="toggleFilter('genre')">
      жанру
      <div class="filter__popup" v-show="activeFilter === 'genre'">
        <ul class="filter__list">
          <li v-for="genre in genres" :key="genre" class="filter__item">{{ genre }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.filter__popup {
  position: absolute;
  top: 40px;
  left: 0;
  background-color: #313131;
  border-radius: 12px;
  padding: 20px;
  max-height: 240px;
  overflow-y: auto;
  z-index: 10;
}

.filter__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filter__item {
  color: #ffffff;
  cursor: pointer;
}

.filter__button {
  position: relative;
}
</style>