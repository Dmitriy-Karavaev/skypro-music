<script setup>
import tracks from '../data/tracks.js'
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
    <div class="centerblock__filter filter">
      <div class="filter__title">Искать по:</div>
      <div class="filter__button button-author _btn-text">исполнителю</div>
      <div class="filter__button button-year _btn-text">году выпуска</div>
      <div class="filter__button button-genre _btn-text">жанру</div>
    </div>
    <div class="centerblock__content playlist-content">
      <div class="content__title playlist-title">
        <div class="playlist-title__col col01">Трек</div>
        <div class="playlist-title__col col02">Исполнитель</div>
        <div class="playlist-title__col col03">Альбом</div>
        <div class="playlist-title__col col04">
          <svg class="playlist-title__svg">
            <use xlink:href="/img/icon/sprite.svg#icon-watch"></use>
          </svg>
        </div>
      </div>
      <div class="content__playlist playlist">
        <div v-for="track in tracks" :key="track.id" class="playlist__item">
          <div class="playlist__track track">
            <div class="track__title">
              <div class="track__title-image">
                <svg class="track__title-svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-note"></use>
                </svg>
              </div>
              <div class="track__title-text">
                <a class="track__title-link" href="http://">
                  {{ track.title }}
                  <span v-if="track.titleSpan" class="track__title-span">{{ track.titleSpan }}</span>
                </a>
              </div>
            </div>
            <div class="track__author">
              <a class="track__author-link" href="http://">{{ track.author }}</a>
            </div>
            <div class="track__album">
              <a class="track__album-link" href="http://">{{ track.album }}</a>
            </div>
            <div class="track__time">
              <svg class="track__time-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-like"></use>
              </svg>
              <span class="track__time-text">{{ track.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
