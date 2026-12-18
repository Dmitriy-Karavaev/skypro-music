export default defineNuxtPlugin(() => {
  const user = useState('auth:user', () => null)
  try {
    const raw = localStorage.getItem('skypro-music:user')
    if (raw) user.value = JSON.parse(raw)
  } catch {
    localStorage.removeItem('skypro-music:user')
  }
})