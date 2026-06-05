import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

const configuredApiUrl = import.meta.env.VITE_API_URL
const apiBaseUrl =
  import.meta.env.PROD && configuredApiUrl?.startsWith('http://')
    ? '/api'
    : configuredApiUrl || '/api'

export const client = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function login({ email, password }) {
  const { data } = await client.post('/login', {
    email,
    password,
  })

  return data.token
}

export function decodeToken(token) {
  return jwtDecode(token)
}
