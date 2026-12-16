<script setup>
import { usePlayerStore } from '~/stores/player'

const props = defineProps({
  track: {
    type: Object,
    required: true,
  },
})

const playerStore = usePlayerStore()
const { playTrack } = useAudioPlayer()
const { isLiked, toggleLike } = useLikes()

const selectTrack = () => playTrack(props.track)

const onLike = () => toggleLike(props.track)
</script>

<template>
  <div class="playlist__item" @click="selectTrack">
    <div class="playlist__track track">
      <div class="track__title">
        <div class="track__title-image">
          <svg class="track__title-svg">
            <use xlink:href="/img/icon/sprite.svg#icon-note"></use>
          </svg>
        </div>
        <div class="track__title-text">
          <a class="track__title-link" href="#" @click.prevent>
            {{ track.name }}
          </a>
        </div>
      </div>
      <div class="track__author">
        <a class="track__author-link" href="#" @click.prevent>{{ track.author }}</a>
      </div>
      <div class="track__album">
        <a class="track__album-link" href="#" @click.prevent>{{ track.album }}</a>
      </div>
      <div class="track__time">
        <svg
          class="track__time-svg"
          :class="{ 'track__time-like-active': isLiked(track) }"
          @click.stop="onLike"
        >
          <use xlink:href="/img/icon/sprite.svg#icon-like"></use>
        </svg>
        <span class="track__time-text">
          {{ formatDuration(track.duration_in_seconds) }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.playlist__item {
  cursor: pointer;
}

.track__time-like-active {
  fill: #6aeeb7;
}
</style>
