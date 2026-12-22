import { ref, watchEffect } from 'vue';
import { trackId, usePlayerStore } from '~/stores/player';

export function useAudioPlayer() {
  const playerStore = usePlayerStore();

  // индикатор загрузки трека
  const isLoading = ref(false);

  let loadedTrackId = null;

 watchEffect(() => {
    if (playerStore.progress >= 100 && playerStore.isPlaying) {
      playerStore.setPlaying(false);
    }
  });

  const initPlayer = (element) => {
    if (!element) return;
    playerStore.setAudioRef(element);
  };

  const onPlay = () => {
    playerStore.setPlaying(true);
    isLoading.value = false;
  };
  const onPause = () => {
    playerStore.setPlaying(false);
    isLoading.value = false;
  };

  const playTrack = async (track) => {
    if (!track || !playerStore.audioRef) return;
    try {
      
      if (loadedTrackId !== trackId(track)) {
        loadedTrackId = trackId(track);
        playerStore.setCurrentTrack(track);
        playerStore.audioRef.src = track.track_file;
        playerStore.setProgress(0);
        isLoading.value = true;
      }
      await playerStore.audioRef.play();
    } catch {
            isLoading.value = false;
    }
  };

  const pauseTrack = () => {
    playerStore.audioRef?.pause();
  };

  const togglePlay = () => {
    if (!playerStore.audioRef) return;
    if (playerStore.isPlaying) {
      pauseTrack();
    } else if (playerStore.currentTrack) {
      playTrack(playerStore.currentTrack);
    } else if (playerStore.activePlayList.length) {
      playTrack(playerStore.activePlayList[0]);
    }
  };

  const handleTimeUpdate = () => {
    const audio = playerStore.audioRef;
    if (!audio || !audio.duration) return;
    playerStore.setProgress((audio.currentTime / audio.duration) * 100);
  };

  const seekTo = (percentage) => {
    const audio = playerStore.audioRef;
    if (!audio || !playerStore.currentTrack || !audio.duration) return;
    audio.currentTime = (percentage / 100) * audio.duration;
    playerStore.setProgress(percentage);
  };

  const updateVolume = (event) => {
    const audio = playerStore.audioRef;
    if (!audio) return;
    const value = Number(event.target.value);
    playerStore.setVolume(value);
    audio.volume = value / 100;
  };

  const next = () => {
    const track = playerStore.nextTrack();
    if (track) playTrack(track);
  };

  const prev = () => {
    const track = playerStore.prevTrack();
    if (track) playTrack(track);
  };

  const handleTrackEnd = () => {
    if (playerStore.isLoop) {
      const audio = playerStore.audioRef;
      if (audio) {
        audio.currentTime = 0;
        audio.play();
      }
      return;
    }
    next();
  };

  const handleProgressClick = (event) => {
    if (!playerStore.currentTrack) return;
    const bar = event.currentTarget;
    const percentage = (event.offsetX / bar.offsetWidth) * 100;
    seekTo(percentage);
  };

  return {
    initPlayer,
    onPlay,
    onPause,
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
    isLoading,
  };
}
