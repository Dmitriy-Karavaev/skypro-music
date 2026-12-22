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
    setUser(userData) {
      this.user = userData;
      if (import.meta.client) {
        localStorage.setItem(USER_KEY, JSON.stringify(userData));
      }
    },

    clearUser() {
      this.user = null;
      if (import.meta.client) {
        localStorage.removeItem(USER_KEY);
      }
    },

    restoreFromStorage() {
      if (!import.meta.client) return;
      try {
        const raw = localStorage.getItem(USER_KEY);
        if (raw) this.user = JSON.parse(raw);
      } catch {
        localStorage.removeItem(USER_KEY);
      }
    },
  },
});
