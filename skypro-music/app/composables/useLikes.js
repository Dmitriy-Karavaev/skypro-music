export const useLikes = () => {
  const likedTracks = useState('likedTracks', () => [])

  const trackKey = (t) => `${t.name}|${t.author}|${t.album}`

  const isLiked = (track) =>
    likedTracks.value.some((t) => trackKey(t) === trackKey(track))

  function toggleLike(track) {
    if (isLiked(track)) {
      likedTracks.value = likedTracks.value.filter(
        (t) => trackKey(t) !== trackKey(track)
      )
    } else {
      likedTracks.value = [...likedTracks.value, track]
    }
  }

  // восстановление лайков — только после гидратации, на клиенте
  if (import.meta.client) {
    onMounted(() => {
      try {
        const raw = localStorage.getItem('skypro-music:likes')
        if (raw) likedTracks.value = JSON.parse(raw)
      } catch {
        localStorage.removeItem('skypro-music:likes')
      }
    })

    watch(
      likedTracks,
      (list) => {
        try {
          localStorage.setItem('skypro-music:likes', JSON.stringify(list))
        } catch {
           // ошибка ignored: при отсутствии сети считаем трек нелайкнутым
        }
      },
      { deep: true },
    )
  }

  return { likedTracks, isLiked, toggleLike }
}
