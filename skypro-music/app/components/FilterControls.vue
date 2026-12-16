<script setup>
const { tracks } = useTracks()
const filters = useFiltersStore()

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

// подсветка кнопки, по которой применён фильтр
function isActive(type) {
  return filters.filterValue?.type === type
}
</script>

<template>
  <div class="centerblock__filter filter">
    <div class="filter__title">Искать по:</div>
    <div class="filter__button button-author _btn-text" :class="{ filter__button_active: isActive('author') }"
      @click="filters.toggleFilter('author')">
      исполнителю
      <div class="filter__popup" v-show="filters.activeFilter === 'author'">
        <ul class="filter__list">
          <li v-for="author in authors" :key="author" class="filter__item"
            @click="filters.applyFilter('author', author)">
            {{ author }}
          </li>
        </ul>
      </div>
    </div>
    <div class="filter__button button-year _btn-text" :class="{ filter__button_active: isActive('year') }"
      @click="filters.toggleFilter('year')">
      году выпуска
      <div class="filter__popup" v-show="filters.activeFilter === 'year'">
        <ul class="filter__list">
          <li v-for="year in years" :key="year" class="filter__item"
            @click="filters.applyFilter('year', year)">
            {{ year }}
          </li>
        </ul>
      </div>
    </div>
    <div class="filter__button button-genre _btn-text" :class="{ filter__button_active: isActive('genre') }"
      @click="filters.toggleFilter('genre')">
      жанру
      <div class="filter__popup" v-show="filters.activeFilter === 'genre'">
        <ul class="filter__list">
          <li v-for="genre in genres" :key="genre" class="filter__item"
            @click="filters.applyFilter('genre', genre)">
            {{ genre }}
          </li>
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

.filter__item:hover {
  color: #b672ff;
  text-decoration: underline;
}

.filter__button_active {
  color: #b672ff;
  border-color: #b672ff;
}

.filter__button {
  position: relative;
}
</style>
