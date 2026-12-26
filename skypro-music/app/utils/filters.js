
export function getUniqueList(tracks, key) {
  return [...new Set(tracks.map((t) => t[key]))].filter(Boolean).sort();
}

export function getUniqueGenres(tracks) {
  return [...new Set(tracks.flatMap((t) => t.genre ?? []))].filter(Boolean).sort();
}
