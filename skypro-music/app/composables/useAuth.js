const API_URL = 'https://webdev-music-003b5b991590.herokuapp.com';

export const useAuth = () => {
  // данные о пользователе теперь живут в store
  const userStore = useUserStore();

  async function login(email, password) {
    // /user/token/ проверяет пару логин+пароль и выдаёт токены
    const tokens = await $fetch(`${API_URL}/user/token/`, {
      method: 'POST',
      body: { email, password },
    });

    const userData = await $fetch(`${API_URL}/user/login/`, {
      method: 'POST',
      body: { email, password },
    });

    // сохранение данных при входе — через action стора
    userStore.setUser(userData);

    if (import.meta.client) {
      localStorage.setItem('skypro-music:tokens', JSON.stringify(tokens));
    }

    return userData;
  }

  async function signup(email, password, username) {
    const userData = await $fetch(`${API_URL}/user/signup/`, {
      method: 'POST',
      body: { email, password, username },
    });

    // после регистрации сразу входим, чтобы не заставлять логиниться дважды
    await login(email, password);
    return userData;
  }

  function logout() {
    // стирание данных при выходе — через action стора
    userStore.clearUser();
    if (import.meta.client) {
      localStorage.removeItem('skypro-music:tokens');
    }
    navigateTo('/');
  }

  const isAuthenticated = computed(() => userStore.isAuthenticated);

  return { user: computed(() => userStore.user), isAuthenticated, login, signup, logout };
};
