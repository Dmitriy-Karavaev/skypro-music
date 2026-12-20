// tests/shuffleArray.test.js
import { describe, it, expect } from 'vitest';
import { shuffleArray } from './player';

describe('shuffleArray', () => {
  it('возвращает массив той же длины', () => {
    const arr = [1, 2, 3, 4, 5];
    expect(shuffleArray(arr)).toHaveLength(arr.length);
  });

  it('содержит те же элементы, что и исходный', () => {
    const arr = [1, 2, 3, 4, 5];
    const result = shuffleArray(arr);
    expect([...result].sort()).toEqual([...arr].sort());
  });

  it('не меняет исходный массив', () => {
    const arr = [1, 2, 3, 4, 5];
    shuffleArray(arr);
    expect(arr).toEqual([1, 2, 3, 4, 5]);
  });

  // вот он — новый тест:
  it('возвращает новый массив, а не ссылку на исходный', () => {
    const arr = [1, 2, 3];
    expect(shuffleArray(arr)).not.toBe(arr);
  });

  it('работает с пустым массивом', () => {
    expect(shuffleArray([])).toEqual([]);
  });
});
