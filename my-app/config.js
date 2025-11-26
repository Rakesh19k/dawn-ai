import axios from 'axios'
import { VITE_APP_SOCKET_URL } from '@env';

export const BASE_URL = VITE_APP_SOCKET_URL

const instance = axios.create({
  baseURL: BASE_URL,
})

export default instance
