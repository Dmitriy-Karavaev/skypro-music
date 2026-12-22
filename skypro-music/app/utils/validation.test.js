import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword, validateUsername } from './validation';

describe('validateEmail', () => {
  it('пустое значение — ошибка', () => {
    expect(validateEmail('')).not.toBe('');
  });

  it('только пробелы — ошибка', () => {
    expect(validateEmail('   ')).not.toBe('');
  });

  it('без @ — ошибка', () => {
    expect(validateEmail('testmail.ru')).not.toBe('');
  });

  it('без домена после точки — ошибка', () => {
    expect(validateEmail('test@mail.')).not.toBe('');
  });

  it('пробел внутри адреса — ошибка', () => {
    expect(validateEmail('te st@mail.ru')).not.toBe('');
  });

  it('корректная почта — без ошибки', () => {
    expect(validateEmail('test@mail.ru')).toBe('');
  });
});

describe('validatePassword', () => {
  it('пустое значение — ошибка', () => {
    expect(validatePassword('')).not.toBe('');
  });

  it('только пробелы — ошибка', () => {
    expect(validatePassword('   ')).not.toBe('');
  });

  it('короче 8 символов — ошибка', () => {
    expect(validatePassword('a1b2c3')).not.toBe('');
  });

  it('ровно 8 символов — без ошибки', () => {
    expect(validatePassword('a1b2c3d4')).toBe('');
  });

  it('длинный пароль — без ошибки', () => {
    expect(validatePassword('a1b2c3d4e5f6')).toBe('');
  });
});

describe('validateUsername', () => {
  it('пустое значение — ошибка', () => {
    expect(validateUsername('')).not.toBe('');
  });

  it('только пробелы — ошибка', () => {
    expect(validateUsername('   ')).not.toBe('');
  });

  it('корректное имя — без ошибки', () => {
    expect(validateUsername('Дмитрий')).toBe('');
  });
});
