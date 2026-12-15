import { usePlayerStore } from '~/stores/player'

export function useAudioPlayer() {
  const playerStore = usePlayerStore()
  const { tracks } = useTracks()

  // держим плейлист в хранилище актуальным
  watch(tracks, (list) => playerStore.setPlaylist(list ?? []), { immediate: true })

  // инициализация: связываем тег <audio> со store
  const initPlayer = (element) => {
    if (!element) return
    playerStore.setAudioRef(element)
  }

  // воспроизведение трека
  const playTrack = async (track) => {
    if (!track || !playerStore.audioRef) return
    try {
      // новый трек — сбрасываем источник и прогресс,
      // тот же трек — просто продолжаем с паузы
      if (playerStore.currentTrack?._id !== track._id) {
        playerStore.setCurrentTrack(track)
        playerStore.audioRef.src = track.track_file
        playerStore.setProgress(0)
      }
      await playerStore.audioRef.play()
      playerStore.setPlaying(true)
    } catch (error) {
      playerStore.setPlaying(false)
    }
  }

  // пауза
  const pauseTrack = () => {
    if (!playerStore.audioRef) return
    playerStore.audioRef.pause()
    playerStore.setPlaying(false)
  }

  // переключение play/pause мгновенно, из одного места
  const togglePlay = () => {
    if (!playerStore.audioRef) return
    if (playerStore.isPlaying) {
      pauseTrack()
    } else if (playerStore.currentTrack) {
      playTrack(playerStore.currentTrack)
    } else if (playerStore.playlist.length) {
      playTrack(playerStore.playlist[0])
    }
  }

  // плавный прогресс из реального времени аудио
  const handleTimeUpdate = () => {
    const audio = playerStore.audioRef
    if (!audio || !audio.duration) return
    playerStore.setProgress((audio.currentTime / audio.duration) * 100)
  }

  // перемотка в процентную позицию
  const seekTo = (percentage) => {
    const audio = playerStore.audioRef
    if (!audio || !playerStore.currentTrack || !audio.duration) return
    audio.currentTime = (percentage / 100) * audio.duration
    playerStore.setProgress(percentage)
  }

  // громкость: значение берём из ползунка, store и звук обновляем вместе
  const updateVolume = (event) => {
    const audio = playerStore.audioRef
    if (!audio) return
    const value = Number(event.target.value)
    playerStore.setVolume(value)
    audio.volume = value / 100
  }

  // навигация по плейлисту из store
  const playIndex = (index) => {
    const count = playerStore.playlist.length
    if (!count) return
    playTrack(playerStore.playlist[(index + count) % count])
  }

  const next = () => {
    const i = playerStore.playlist.findIndex(
      (t) => t._id === playerStore.currentTrack?._id
    )
    playIndex(i + 1)
  }

  const prev = () => {
    const i = playerStore.playlist.findIndex(
      (t) => t._id === playerStore.currentTrack?._id
    )
    playIndex(i - 1)
  }

  // конец трека — автоматически следующий
  const handleTrackEnd = () => {
    playerStore.setPlaying(false)
    next()
  }

  // клик по прогресс-бару
  const handleProgressClick = (event) => {
    if (!playerStore.currentTrack) return
    const bar = event.currentTarget
    const percentage = (event.offsetX / bar.offsetWidth) * 100
    seekTo(percentage)
  }

  return {
    initPlayer,
    playTrack,
    pauseTrack,
    togglePlay,
    handleTimeUpdate,
    handleTrackEnd,
    seekTo,
    updateVolume,
    next,
    prev,
    handleProgressClick,
  }
}
