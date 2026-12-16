<script setup>
useHead({
  title: 'Skypro.Music — Избранное',
})

const { likedTracks } = useLikes()
</script>

<template>
  <div class="main__centerblock centerblock">
    <h2 class="centerblock__h2">Мой плейлист</h2>
    <div class="centerblock__content">
      <Track
        v-for="track in likedTracks"
        :key="track._id"
        :track="track"
      />
      <p v-if="likedTracks.length === 0" class="playlist__empty">
        Вы пока не добавили ни одного трека
      </p>
    </div>
  </div>
</template>

<style scoped>
.playlist__empty {
  color: #ffffff;
  opacity: 0.6;
  padding: 20px 0;
}
</style>
