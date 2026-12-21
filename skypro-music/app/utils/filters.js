// app/utils/filters.js

// Уникальные непустые значения поля трека, отсортированные по алфавиту
export function getUniqueList(tracks, key) {
  return [...new Set(tracks.map((t) => t[key]))].filter(Boolean).sort();
}

// Жанры — массивы внутри трека, поэтому сначала разворачиваем их в один список
export function getUniqueGenres(tracks) {
  return [...new Set(tracks.flatMap((t) => t.genre ?? []))].filter(Boolean).sort();
}
