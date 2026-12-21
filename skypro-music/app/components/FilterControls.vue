<script setup>
const { tracks } = useTracks();
const filters = useFiltersStore();

const authors = computed(() => getUniqueList(tracks.value, 'author'));
const genres = computed(() => getUniqueGenres(tracks.value));

// подсветка кнопки, по которой применён фильтр
function isActive(type) {
  return filters.filterValue?.type === type;
}

// кнопка «году выпуска» активна, когда выбран порядок, отличный от умолчания
function isYearActive() {
  return filters.sortOrder !== 'default';
}

const sortOptions = [
  { label: 'По умолчанию', value: 'default' },
  { label: 'Сначала новые', value: 'desc' },
  { label: 'Сначала старые', value: 'asc' },
];
</script>

<template>
  <div class="centerblock__filter filter">
    <div class="filter__title">Искать по:</div>
    <div
      class="filter__button button-author _btn-text"
      :class="{ filter__button_active: isActive('author') }"
      @click="filters.toggleFilter('author')"
    >
      исполнителю
      <div v-show="filters.activeFilter === 'author'" class="filter__popup">
        <ul class="filter__list">
          <li
            v-for="author in authors"
            :key="author"
            class="filter__item"
            @click="filters.applyFilter('author', author)"
          >
            {{ author }}
          </li>
        </ul>
      </div>
    </div>
    <div
      class="filter__button button-year _btn-text"
      :class="{ filter__button_active: isYearActive() }"
      @click="filters.toggleFilter('year')"
    >
      году выпуска
      <div v-show="filters.activeFilter === 'year'" class="filter__popup">
        <ul class="filter__list">
          <li
            v-for="option in sortOptions"
            :key="option.value"
            class="filter__item"
            :class="{ filter__item_active: filters.sortOrder === option.value }"
            @click="filters.setSortOrder(option.value)"
          >
            {{ option.label }}
          </li>
        </ul>
      </div>
    </div>
    <div
      class="filter__button button-genre _btn-text"
      :class="{ filter__button_active: isActive('genre') }"
      @click="filters.toggleFilter('genre')"
    >
      жанру
      <div v-show="filters.activeFilter === 'genre'" class="filter__popup">
        <ul class="filter__list">
          <li
            v-for="genre in genres"
            :key="genre"
            class="filter__item"
            @click="filters.applyFilter('genre', genre)"
          >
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

.filter__item_active {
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
