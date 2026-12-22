// Проверка почты: 
export function validateEmail(email) {
  const value = email.trim();

  if (!value) return 'Укажите почту';
  if (!/^\S+@\S+\.\S+$/.test(value)) return 'Некорректный формат почты';

  return '';
}

// Проверка пароля: 
export function validatePassword(password) {
  if (!password) return 'Укажите пароль';
  if (password.length < 8) return 'Пароль должен быть не короче 8 символов';

  return '';
}

// Проверка имени: 
export function validateUsername(username) {
  if (username.trim() === '') return 'Введите имя';

  return '';
}
