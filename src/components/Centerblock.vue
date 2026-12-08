<script setup>
const tracks = [
  { id: 1, title: 'Guilt', titleSpan: '', author: 'Nero', album: 'Welcome Reality', time: '4:44' },
  { id: 2, title: 'Elektro', titleSpan: '', author: 'Dynoro, Outwork, Mr. Gee', album: 'Elektro', time: '2:22' },
  { id: 3, title: 'I’m Fire', titleSpan: '', author: 'Ali Bakgor', album: 'I’m Fire', time: '2:22' },
  { id: 4, title: 'Non Stop', titleSpan: '(Remix)', author: 'Стоункат, Psychopath', album: 'Non Stop', time: '4:12' },
  { id: 5, title: 'Run Run', titleSpan: '(feat. AR/CO)', author: 'Jaded, Will Clarke, AR/CO', album: 'Run Run', time: '2:54' },
  { id: 6, title: 'Eyes on Fire', titleSpan: '(Zeds Dead Remix)', author: 'Blue Foundation, Zeds Dead', album: 'Eyes on Fire', time: '5:20' },
  { id: 7, title: 'Mucho Bien', titleSpan: '(Hi Profile Remix)', author: 'HYBIT, Mr. Black, Offer Nissim, Hi Profile', album: 'Mucho Bien', time: '3:41' },
  { id: 8, title: 'Knives n Cherries', titleSpan: '', author: 'minthaze', album: 'Captivating', time: '1:48' },
  { id: 9, title: 'How Deep Is Your Love', titleSpan: '', author: 'Calvin Harris, Disciples', album: 'How Deep Is Your Love', time: '3:32' },
  { id: 10, title: 'Morena', titleSpan: '', author: 'Tom Boxer', album: 'Soundz Made in Romania', time: '3:36' },
]
</script>

<template>
  <div class="main__centerblock centerblock">
    <div class="centerblock__search search">
      <svg class="search__svg">
        <use xlink:href="/img/icon/sprite.svg#icon-search"></use>
      </svg>
      <input
        class="search__text"
        type="search"
        placeholder="Поиск"
        name="search"
      />
    </div>
    <h2 class="centerblock__h2">Треки</h2>
    <div class="centerblock__filter filter">
      <div class="filter__title">Искать по:</div>
      <div class="filter__button button-author _btn-text">исполнителю</div>
      <div class="filter__button button-year _btn-text">году выпуска</div>
      <div class="filter__button button-genre _btn-text">жанру</div>
    </div>
    <div class="centerblock__content playlist-content">
      <div class="content__title playlist-title">
        <div class="playlist-title__col col01">Трек</div>
        <div class="playlist-title__col col02">Исполнитель</div>
        <div class="playlist-title__col col03">Альбом</div>
        <div class="playlist-title__col col04">
          <svg class="playlist-title__svg">
            <use xlink:href="/img/icon/sprite.svg#icon-watch"></use>
          </svg>
        </div>
      </div>
      <div class="content__playlist playlist">
        <div v-for="track in tracks" :key="track.id" class="playlist__item">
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
      </div>
    </div>
  </div>
</template>

<style scoped>
</style>
