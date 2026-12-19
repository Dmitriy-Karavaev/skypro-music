import { defineStore } from 'pinia'

// тасование Фишера–Йетса: честный случайный порядок без повторов
function shuffleArray(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const usePlayerStore = defineStore('player', {
  state: () => ({
    currentTrack: null,
    playlist: [],
    shuffledPlaylist: [],
    isPlaying: false,
    isShuffle: false,
    isLoop: false,
    progress: 0,
    volume: 50,
    audioRef: null,
  }),

  getters: {
    // активный порядок воспроизведения: обычный или перемешанный
    activePlaylist: (state) =>
      state.isShuffle ? state.shuffledPlaylist : state.playlist,
    canNext() {
      if (!this.currentTrack) return false
      const idx = this.activePlaylist.findIndex(
        (t) => t._id === this.currentTrack._id,
      )
      return idx !== -1 && idx < this.activePlaylist.length - 1
    },
    canPrev() {
      if (!this.currentTrack) return false
      const idx = this.activePlaylist.findIndex(
        (t) => t._id === this.currentTrack._id,
      )
      return idx > 0
    },
  },

  actions: {
    setCurrentTrack(track) {
      this.currentTrack = track
    },
    setPlaylist(tracks) {
      this.playlist = tracks ?? []
      // при включённом шаффле пересобираем случайный порядок под новый список
      if (this.isShuffle) this.shuffledPlaylist = shuffleArray(this.playlist)
    },
    setShuffle(value) {
      this.isShuffle = value
      if (this.isShuffle) this.shuffledPlaylist = shuffleArray(this.playlist)
    },
    toggleShuffle() {
      this.setShuffle(!this.isShuffle)
    },
    toggleLoop() {
      this.isLoop = !this.isLoop
    },
    nextTrack() {
      if (!this.canNext) return null
      const idx = this.activePlaylist.findIndex(
        (t) => t._id === this.currentTrack._id,
      )
      this.setCurrentTrack(this.activePlaylist[idx + 1])
      return this.currentTrack
    },
    prevTrack() {
      if (!this.canPrev) return null
      const idx = this.activePlaylist.findIndex(
        (t) => t._id === this.currentTrack._id,
      )
      this.setCurrentTrack(this.activePlaylist[idx - 1])
      return this.currentTrack
    },
    setProgress(progress) {
      this.progress = progress
    },
    setVolume(volume) {
      this.volume = volume
    },
    setPlaying(isPlaying) {
      this.isPlaying = isPlaying
    },
    setAudioRef(element) {
      this.audioRef = element
      if (this.audioRef) {
        this.audioRef.volume = this.volume / 100
      }
    },
  },
})

