<script setup>
const { tracks, loading, error } = useTracks()
</script>

<template>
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

    <div v-if="loading" class="content__playlist playlist">
      <div class="playlist__status">Загрузка треков…</div>
    </div>
    <div v-else-if="error" class="content__playlist playlist">
      <div class="playlist__status">
        Не удалось загрузить треки. Проверьте подключение к интернету и обновите страницу
      </div>
    </div>
    <div v-else class="content__playlist playlist">
      <Track v-for="track in tracks" :key="track._id" :track="track" />
    </div>
  </div>
</template>

<style scoped></style>
