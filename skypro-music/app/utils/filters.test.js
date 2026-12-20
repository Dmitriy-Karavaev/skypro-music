import { describe, it, expect } from 'vitest';
import { getUniqueList, getUniqueGenres } from './filters';

describe('getUniqueList', () => {
  it('убирает дубликаты', () => {
    const tracks = [{ author: 'A' }, { author: 'A' }, { author: 'B' }];
    expect(getUniqueList(tracks, 'author')).toEqual(['A', 'B']);
  });

  it('убирает пустые значения', () => {
    const tracks = [{ author: 'A' }, { author: '' }, { author: null }];
    expect(getUniqueList(tracks, 'author')).toEqual(['A']);
  });

  it('сортирует по алфавиту', () => {
    const tracks = [{ author: 'B' }, { author: 'A' }];
    expect(getUniqueList(tracks, 'author')).toEqual(['A', 'B']);
  });

  it('пустой массив треков — пустой список', () => {
    expect(getUniqueList([], 'author')).toEqual([]);
  });
});

describe('getUniqueGenres', () => {
  it('разворачивает массивы жанров и убирает дубликаты', () => {
    const tracks = [{ genre: ['rock', 'pop'] }, { genre: ['pop', 'jazz'] }];
    expect(getUniqueGenres(tracks)).toEqual(['jazz', 'pop', 'rock']);
  });

  it('трек без жанра не ломает список', () => {
    const tracks = [{ genre: ['rock'] }, {}];
    expect(getUniqueGenres(tracks)).toEqual(['rock']);
  });

  it('пустой массив — пустой список', () => {
    expect(getUniqueGenres([])).toEqual([]);
  });
});
