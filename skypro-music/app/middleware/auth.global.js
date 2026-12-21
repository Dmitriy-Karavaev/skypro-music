export default defineNuxtRouteMiddleware((to) => {
  // на сервере localStorage недоступен — решаем только на клиенте
  if (import.meta.server) return;

  if (to.path !== '/favorites') return;

  const { isAuthenticated } = useAuth();
  if (!isAuthenticated.value) {
    return navigateTo('/signin');
  }
});
