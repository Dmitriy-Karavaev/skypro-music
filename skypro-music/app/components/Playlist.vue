<script setup>
const { tracks, loading, error } = useTracks();
const filters = useFiltersStore();
const playerStore = usePlayerStore();

const filteredTracks = computed(() => {
  let list = tracks.value;

  const f = filters.filterValue;
  if (f) {
    list = list.filter((t) => {
      if (f.type === 'author') return t.author === f.value;
      if (f.type === 'genre') return (t.genre ?? []).includes(f.value);
      return true;
    });
  }

  const time = (t) => new Date(t.release_date).getTime() || 0;
  if (filters.sortOrder === 'desc') {
    list = [...list].sort((a, b) => time(b) - time(a)); // сначала новые
  } else if (filters.sortOrder === 'asc') {
    list = [...list].sort((a, b) => time(a) - time(b)); // сначала старые
  }

  return list;
});

watch(
  filteredTracks,
  (list) => {
    const next = JSON.stringify(list ?? []);
    if (JSON.stringify(playerStore.playList) !== next) {
      playerStore.setPlayList(list ?? []);
    }
  },
  { immediate: true }
);
</script>

<template>
  <div class="centerblock__content playlist-content">
    <div class="content__title playlist-title">
      <div class="playlist-title__col col01">Трек</div>
      <div class="playlist-title__col col02">Исполнитель</div>
      <div class="playlist-title__col col03">Альбом</div>
      <div class="playlist-title__col col04">
        <svg class="playlist-title__svg">
          <use xlink:href="/img/icon/sprite.svg#icon-watch" />
        </svg>
      </div>
    </div>

    <div v-if="loading" class="content__playlist playlist">
      <div class="playlist__status">Загрузка треков…</div>
    </div>
    <div v-else-if="error" class="content__playlist playlist">
      <div class="playlist__status">
        Не удалось загрузить треки. Проверьте подключение к интернету и обновите страницу
      </div>
    </div>
    <div v-else-if="!filteredTracks.length" class="content__playlist playlist">
      <div class="playlist__status">Ничего не найдено по выбранному фильтру</div>
    </div>
    <div v-else class="content__playlist playlist">
      <TrackItem v-for="track in filteredTracks" :key="trackId(track)" :track="track" />
    </div>
  </div>
</template>
