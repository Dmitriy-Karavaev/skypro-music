const API_URL = 'https://skypro-music-api.skyeng.tech'

export const useAuth = () => {
  // данные пользователя доступны всему приложению
  const user = useState('auth:user', () => null)

  if (import.meta.client) {
    onMounted(() => {
      try {
        const raw = localStorage.getItem('skypro-music:user')
        if (raw) user.value = JSON.parse(raw)
      } catch {
        localStorage.removeItem('skypro-music:user')
      }
    })
  }

  async function login(email, password) {
    // /user/token/ и проверяет пару логин+пароль, и выдаёт токены
    const tokens = await $fetch(`${API_URL}/user/token/`, {
      method: 'POST',
      body: { email, password },
    })

    const userData = await $fetch(`${API_URL}/user/login/`, {
      method: 'POST',
      body: { email, password },
    })

    user.value = userData

    if (import.meta.client) {
      localStorage.setItem('skypro-music:tokens', JSON.stringify(tokens))
      localStorage.setItem('skypro-music:user', JSON.stringify(userData))
    }

    return userData
  }

   async function signup(email, password, username) {
    const userData = await $fetch(`${API_URL}/user/signup/`, {
      method: 'POST',
      body: { email, password, username },
    })

    // после регистрации сразу входим, чтобы не заставлять логиниться дважды
    await login(email, password)
    return userData
  }

  function logout() {
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem('skypro-music:tokens')
      localStorage.removeItem('skypro-music:user')
    }
    navigateTo('/')
  }

  const isAuthenticated = computed(() => !!user.value)

  return { user, isAuthenticated, login, logout }
}
