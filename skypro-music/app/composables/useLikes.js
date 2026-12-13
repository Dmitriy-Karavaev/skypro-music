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

  return { likedTracks, isLiked, toggleLike }
}