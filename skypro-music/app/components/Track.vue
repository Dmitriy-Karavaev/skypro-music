<script setup>
defineProps({
  track: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="playlist__item">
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
</template>

<style scoped>
</style>
