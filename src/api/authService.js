import axiosClient from './axiosClient'

export async function fullLogout(auth0Logout) {
  try {
    await axiosClient.post('/api/auth/logout')
  } catch (err) {
    console.warn('Spring Boot logout failed (continuing):', err.message)
  } finally {
    auth0Logout({ logoutParams: { returnTo: window.location.origin } })
  }
}
