const API_URL = 'https://webdev-music-003b5b991590.herokuapp.com';

export const useAuth = () => {
  const userStore = useUserStore();

  async function login(email, password) {
    const tokens = await $fetch(`${API_URL}/user/token/`, {
      method: 'POST',
      body: { email, password },
    });

    const userData = await $fetch(`${API_URL}/user/login/`, {
      method: 'POST',
      body: { email, password },
    });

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

    await login(email, password);
    return userData;
  }

  function logout() {
    userStore.clearUser();
    if (import.meta.client) {
      localStorage.removeItem('skypro-music:tokens');
    }
    navigateTo('/');
  }

  const isAuthenticated = computed(() => userStore.isAuthenticated);

  return { user: computed(() => userStore.user), isAuthenticated, login, signup, logout };
};
