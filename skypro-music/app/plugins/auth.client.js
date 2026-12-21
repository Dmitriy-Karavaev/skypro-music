export default defineNuxtPlugin(() => {
  const userStore = useUserStore();
  // получение данных об авторизации после перезезагрузки — из Local Storage
  userStore.restoreFromStorage();
});
