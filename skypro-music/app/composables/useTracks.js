const API_URL = 'https://webdev-music-003b5b991590.herokuapp.com';

export const useTracks = () => {
  const {
    data: response,
    status,
    error,
  } = useFetch(`${API_URL}/catalog/track/all/`, { key: 'tracks' });

  // в ответе API список треков лежит в поле data
  const tracks = computed(() => response.value?.data ?? []);

  // статус запроса: pending = идёт загрузка
  const loading = computed(() => status.value === 'pending');

  // ошибка запроса → показываем страницу ошибки
  watch(error, (err) => {
    if (err) {
      showError(
        createError({
          statusCode: err.statusCode || err.status || 500,
          statusMessage: 'Не удалось загрузить треки',
        })
      );
    }
  });

  return { tracks, loading, error };
};

// форматирование длительности: секунды → «мин:сек»
export const formatDuration = (seconds) => {
  if (!Number.isFinite(seconds)) return '--:--';
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min}:${String(sec).padStart(2, '0')}`;
};
