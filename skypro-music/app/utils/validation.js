export function validateEmail(email) {
  const value = email.trim();

  if (!value) return 'Укажите почту';
  if (!/^\S+@\S+\.\S+$/.test(value)) return 'Некорректный формат почты';

  return '';
}

export function validatePassword(password) {
  if (!password) return 'Укажите пароль';
  if (password.length < 8) return 'Пароль должен быть не короче 8 символов';

  return '';
}

export function validateUsername(username) {
  if (username.trim() === '') return 'Введите имя';

  return '';
}
