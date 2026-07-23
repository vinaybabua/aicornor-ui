import axios from 'axios'

let _auth0Client = null
export const setAuth0Client = (client) => { _auth0Client = client }

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

// Public GET paths — never attach a token (avoids stale-audience 401)
const PUBLIC_GET = ['/api/courses', '/api/posts', '/api/authors', '/api/tracks', '/api/algorithms']
const isPublicGet = (cfg) =>
  (cfg.method || 'get').toLowerCase() === 'get' &&
  PUBLIC_GET.some(p => (cfg.url || '').includes(p))

// Protected paths — a 401 here means session expired → logout
const PROTECTED = ['/api/users', '/api/enrollments', '/api/progress', '/api/dashboard', '/api/auth/me']

axiosClient.interceptors.request.use(async (config) => {
  if (isPublicGet(config)) return config
  if (_auth0Client) {
    try {
      const token = await _auth0Client.getAccessTokenSilently()
      if (token) config.headers.Authorization = `Bearer ${token}`
    } catch (err) {
      console.debug('No Auth0 token:', err.message)
    }
  }
  return config
})

axiosClient.interceptors.response.use(
  res => res,
  async (error) => {
    const path = error.config?.url || ''
    const isProtected = PROTECTED.some(p => path.includes(p))
    if (error.response?.status === 401 && isProtected && _auth0Client) {
      const { fullLogout } = await import('./authService')
      await fullLogout(_auth0Client.logout)
    }
    return Promise.reject(error)
  }
)

export default axiosClient
