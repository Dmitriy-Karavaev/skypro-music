import { ref, watchEffect } from 'vue';
import { trackId, usePlayerStore } from '~/stores/player';

export function useAudioPlayer() {
  const playerStore = usePlayerStore();

  // индикатор загрузки трека: горит с клика до подтверждения воспроизведения
  const isLoading = ref(false);

  // идентификатор трека, реально загруженного в <audio> сейчас
  // нужен потому, что currentTrack в store меняется раньше, чем источник аудио
  let loadedTrackId = null;

  // конец трека: если прогресс дошёл до 100 при играющем плеере — выключаем
  watchEffect(() => {
    if (playerStore.progress >= 100 && playerStore.isPlaying) {
      playerStore.setPlaying(false);
    }
  });

  // инициализация: связываем тег <audio> со store
  const initPlayer = (element) => {
    if (!element) return;
    playerStore.setAudioRef(element);
  };

  // реальное состояние воспроизведения приходит из событий audio
  const onPlay = () => {
    playerStore.setPlaying(true);
    isLoading.value = false;
  };
  const onPause = () => {
    playerStore.setPlaying(false);
    isLoading.value = false;
  };

  // воспроизведение трека
  const playTrack = async (track) => {
    if (!track || !playerStore.audioRef) return;
    try {
      // новый трек — сбрасываем источник и прогресс,
      // тот же трек — просто продолжаем с паузы.
      // сравниваем с тем, что реально загружено в аудио, а не с currentTrack:
      // nextTrack/prevTrack уже успевают поменять его в store до этого вызова
      if (loadedTrackId !== trackId(track)) {
        loadedTrackId = trackId(track);
        playerStore.setCurrentTrack(track);
        playerStore.audioRef.src = track.track_file;
        playerStore.setProgress(0);
        isLoading.value = true;
      }
      await playerStore.audioRef.play();
    } catch {
      // промис отклонён — события play не будет, гасим индикатор
      isLoading.value = false;
    }
  };

  // пауза: событие pause с тега само сбросит isPlaying
  const pauseTrack = () => {
    playerStore.audioRef?.pause();
  };

  // переключение play/pause из одного места
  const togglePlay = () => {
    if (!playerStore.audioRef) return;
    if (playerStore.isPlaying) {
      pauseTrack();
    } else if (playerStore.currentTrack) {
      playTrack(playerStore.currentTrack);
    } else if (playerStore.activePlayList.length) {
      // старт без выбранного трека — играем первый по активному порядку
      playTrack(playerStore.activePlayList[0]);
    }
  };

  // плавный прогресс из реального времени аудио
  const handleTimeUpdate = () => {
    const audio = playerStore.audioRef;
    if (!audio || !audio.duration) return;
    playerStore.setProgress((audio.currentTime / audio.duration) * 100);
  };

  // перемотка в процентную позицию
  const seekTo = (percentage) => {
    const audio = playerStore.audioRef;
    if (!audio || !playerStore.currentTrack || !audio.duration) return;
    audio.currentTime = (percentage / 100) * audio.duration;
    playerStore.setProgress(percentage);
  };

  // громкость: значение берём из ползунка, store и звук обновляем вместе
  const updateVolume = (event) => {
    const audio = playerStore.audioRef;
    if (!audio) return;
    const value = Number(event.target.value);
    playerStore.setVolume(value);
    audio.volume = value / 100;
  };

  // навигация по плейлисту через actions store:
  // границы учитываются внутри store (canNext/canPrev)
  const next = () => {
    const track = playerStore.nextTrack();
    if (track) playTrack(track);
  };

  const prev = () => {
    const track = playerStore.prevTrack();
    if (track) playTrack(track);
  };

  // конец трека: loop — играем текущий заново, иначе идём дальше
  const handleTrackEnd = () => {
    if (playerStore.isLoop) {
      const audio = playerStore.audioRef;
      if (audio) {
        audio.currentTime = 0;
        audio.play();
      }
      return;
    }
    // без loop на последнем треке просто останавливаемся
    next();
  };

  // клик по прогресс-бару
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
