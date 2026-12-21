// Проверка почты: возвращает текст ошибки или пустую строку, если всё в порядке
export function validateEmail(email) {
  const value = email.trim();

  if (!value) return 'Укажите почту';
  if (!/^\S+@\S+\.\S+$/.test(value)) return 'Некорректный формат почты';

  return '';
}

// Проверка пароля: возвращает текст ошибки или пустую строку, если всё в порядке
export function validatePassword(password) {
  if (!password) return 'Укажите пароль';
  if (password.length < 8) return 'Пароль должен быть не короче 8 символов';

  return '';
}
