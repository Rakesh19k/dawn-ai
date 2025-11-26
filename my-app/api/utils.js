import CryptoJS from 'crypto-js'

export function createHmac(message) {
  const hash = CryptoJS.HmacSHA256(message, process.env.REACT_APP_HMAC_SEC_KEY)
  return hash.toString(CryptoJS.enc.Hex)
}
