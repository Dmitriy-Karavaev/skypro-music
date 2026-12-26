<script setup>
const playerStore = usePlayerStore();
const { isLiked, toggleLike } = useLikes();

const { isPlaying, progress, currentTrack, volume, isShuffle, isLoop, canNext, canPrev } =
  storeToRefs(playerStore);

const {
  initPlayer,
  onPlay,
  onPause,
  togglePlay,
  handleTimeUpdate,
  handleTrackEnd,
  updateVolume,
  next,
  prev,
  handleProgressClick,
  isLoading,
} = useAudioPlayer();

const onLikeClick = () => {
  if (currentTrack.value) toggleLike(currentTrack.value);
};
</script>

<template>
  <div class="bar">
    <div class="bar__content">
      <div class="bar__player-progress" @click="handleProgressClick">
        <div class="bar__progress-fill" :style="{ width: progress + '%' }" />
      </div>
      <div class="bar__player-block">
        <div class="bar__player player">
          <div class="player__controls">
            <div
              class="player__btn-prev"
              :class="{ 'player__btn-prev_disabled': !canPrev }"
              @click="prev"
            >
              <svg class="player__btn-prev-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-prev" />
              </svg>
            </div>

            <div class="player__btn-play _btn" @click="togglePlay">
              <div v-if="isLoading" class="player__loader" />
              <svg v-else-if="!isPlaying" class="player__btn-play-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-play" />
              </svg>
              <span v-else class="player__pause">
                <span />
                <span />
              </span>
            </div>
            <div
              class="player__btn-next"
              :class="{ 'player__btn-next_disabled': !canNext }"
              @click="next"
            >
              <svg class="player__btn-next-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-next" />
              </svg>
            </div>
            <div
              class="player__btn-repeat _btn-icon"
              :class="{ 'player__btn-icon_active': isLoop }"
              @click="playerStore.toggleLoop()"
            >
              <svg class="player__btn-repeat-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-repeat" />
              </svg>
            </div>
            <div
              class="player__btn-shuffle _btn-icon"
              :class="{ 'player__btn-icon_active': isShuffle }"
              @click="playerStore.toggleShuffle()"
            >
              <svg class="player__btn-shuffle-svg">
                <use xlink:href="/img/icon/sprite.svg#icon-shuffle" />
              </svg>
            </div>
          </div>

          <div class="player__track-play track-play">
            <div class="track-play__contain">
              <div class="track-play__image">
                <svg class="track-play__svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-note" />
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
              <div
                class="track-play__like _btn-icon"
                 :class="{ 'track-play__like_active': currentTrack && isLiked(currentTrack) }"
                @click="onLikeClick"
              >
                <svg class="track-play__like-svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-like" />
                </svg>
              </div>
              <div class="track-play__dislike _btn-icon">
                <svg class="track-play__dislike-svg">
                  <use xlink:href="/img/icon/sprite.svg#icon-dislike" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="bar__volume-block volume">
          <div class="volume__content">
            <div class="volume__image">
              <svg class="volume__svg">
                <use xlink:href="/img/icon/sprite.svg#icon-volume" />
              </svg>
            </div>
            <div class="volume__progress _btn">
              <input
                class="volume__progress-line _btn"
                type="range"
                name="range"
                min="0"
                max="100"
                step="1"
                :value="volume"
                :style="{
                  background: `linear-gradient(to right, #fff ${volume}%, #6a6a6a ${volume}%)`,
                }"
                @input="updateVolume"
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <audio
      :ref="initPlayer"
      @play="onPlay"
      @pause="onPause"
      @timeupdate="handleTimeUpdate"
      @ended="handleTrackEnd"
    />
  </div>
</template>

<style scoped>
.bar__progress-fill {
  height: 100%;
  background-color: #ffffff;
  transition: width 0.25s linear;
}

.player__btn-prev,
.player__btn-play,
.player__btn-next,
.player__btn-icon {
  cursor: pointer;
}

.player__btn-prev_disabled,
.player__btn-next_disabled {
  cursor: default;
  opacity: 0.3;
}

.player__btn-icon_active svg {
  fill: #ffffff;
}

.track-play__like_active svg {
  fill: #6aeeb7;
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

.player__loader {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.25);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: player-spin 0.8s linear infinite;
}

@keyframes player-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
