<script setup>
const { tracks } = useTracks()

const currentTrack = useState('currentTrack', () => null)
const isPlaying = ref(false)
const currentTime = ref(0)
const volume = ref(0.5)

const audio = useTemplateRef('audio')

async function play() {
  try {
    await audio.value.play()
    isPlaying.value = true
  } catch (e) {
    isPlaying.value = false
  }
}

function togglePlay() {
  if (!audio.value) return
  // если трек не выбран — стартуем с первого
  if (!currentTrack.value && tracks.value.length) {
    currentTrack.value = tracks.value[0]
    return
  }
  if (isPlaying.value) {
    audio.value.pause()
    isPlaying.value = false
  } else {
    play()
  }
}

function playIndex(index) {
  const count = tracks.value.length
  if (!count) return
  const next = tracks.value[(index + count) % count]
  currentTrack.value = next
}

function next() {
  const i = tracks.value.findIndex((t) => t._id === currentTrack.value?._id)
  playIndex(i + 1)
}

function prev() {
  const i = tracks.value.findIndex((t) => t._id === currentTrack.value?._id)
  playIndex(i - 1)
}

function onTimeUpdate() {
  currentTime.value = audio.value.currentTime
}

function onEnded() {
  if (isRepeat.value && currentTrack.value) {
    audio.value.currentTime = 0
    play()
    return
  }
  next()
}

const progressPercent = computed(() => {
  const total = currentTrack.value?.duration_in_seconds
  if (!total || !currentTime.value) return 0
  return (currentTime.value / Number(total)) * 100
})

const progressStyle = computed(() => ({
  width: `${progressPercent.value}%`,
}))

watch(currentTrack, async (track) => {
  currentTime.value = 0
  isPlaying.value = false
  if (track && audio.value) {
    audio.value.volume = volume.value
    await play()
  }
})

watch(volume, (v) => {
  if (audio.value) audio.value.volume = v
})

const isRepeat = ref(false)


</script>

<template>
  <div class="bar">
    <div class="bar__content">
      <div class="bar__player-progress">
        <div class="bar__progress-fill" :style="progressStyle"></div>
      </div>
      <div class="bar__player-block">
        <div class="bar__player player">
          <div class="player__controls">
            <div class="player__btn-prev" @click="prev">
              <svg class="player__btn-prev-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-prev"></use>
              </svg>
            </div>

            <div class="player__btn-play _btn" @click="togglePlay">
              <svg v-if="!isPlaying" class="player__btn-play-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-play"></use>
              </svg>
              <span v-else class="player__pause">
                <span></span>
                <span></span>
              </span>
            </div>
            <div class="player__btn-next" @click="next">
              <svg class="player__btn-next-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-next"></use>
              </svg>
            </div>
            <div class="player__btn-repeat _btn-icon">
              <svg class="player__btn-repeat-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-repeat"></use>
              </svg>
            </div>
            <div class="player__btn-shuffle _btn-icon">
              <svg class="player__btn-shuffle-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-shuffle"></use>
              </svg>
            </div>
          </div>

          <div class="player__track-play track-play">
            <div class="track-play__contain">
              <div class="track-play__image">
                <svg class="track-play__svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-note"></use>
                </svg>
              </div>
              <div class="track-play__author">
                <a class="track-play__author-link" href="#" @click.prevent>
                  {{ currentTrack?.name ?? '--' }}
                </a>
              </div>
              <div class="track-play__album">
                <a class="track-play__album-link" href="#" @click.prevent>
                  {{ currentTrack?.author ?? '--' }}
                </a>
              </div>
            </div>

            <div class="track-play__like-dis">
              <div class="track-play__like _btn-icon">
                <svg class="track-play__like-svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-like"></use>
                </svg>
              </div>
              <div class="track-play__dislike _btn-icon">
                <svg class="track-play__dislike-svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-dislike"></use>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="bar__volume-block volume">
          <div class="volume__content">
            <div class="volume__image">
              <svg class="volume__svg">
                <use xlink:href="/img/icon/sprite.svg#icon-volume"></use>
              </svg>
            </div>
            <div class="volume__progress _btn">
              <input class="volume__progress-line _btn" type="range" name="range" min="0" max="1" step="0.01"
                v-model.number="volume" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <audio ref="audio" :src="currentTrack?.track_file" @timeupdate="onTimeUpdate" @ended="onEnded"></audio>
  </div>
</template>

<style scoped>
.bar__progress-fill {
  height: 100%;
  background-color: #ffffff;
}

.player__btn-prev,
.player__btn-play,
.player__btn-next {
  cursor: pointer;
}

.player__pause {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 14px;
  height: 14px;
}

.player__pause span {
  display: block;
  width: 2px;
  height: 14px;
  background-color: #6a6a6a;
}
</style>
