export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return;

  if (to.path !== '/favorites') return;

  const { isAuthenticated } = useAuth();
  if (!isAuthenticated.value) {
    return navigateTo('/signin');
  }
});
