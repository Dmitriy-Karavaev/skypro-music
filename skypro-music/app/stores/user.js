import { defineStore } from 'pinia';

const USER_KEY = 'skypro-music:user';

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.user,
  },

  actions: {
    // действие №1: сохраняем данные при входе — в стор и в Local Storage
    setUser(userData) {
      this.user = userData;
      if (import.meta.client) {
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
      }
    },

    // действие №2: стираем при выходе — из стора и из Local Storage
    clearUser() {
      this.user = null;
      if (import.meta.client) {
        localStorage.removeItem(USER_KEY);
      }
    },

    // действие №3: восстанавливаем авторизацию после перезагрузки
    restoreFromStorage() {
      if (!import.meta.client) return;
      try {
        const raw = localStorage.getItem(USER_KEY);
        if (raw) this.user = JSON.parse(raw);
      } catch {
        // битый JSON — считаем, что данных нет
        localStorage.removeItem(USER_KEY);
      }
    },
  },
});
