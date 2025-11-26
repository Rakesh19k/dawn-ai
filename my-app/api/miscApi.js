import axios from '@/config';

export const search = (search) => {
  return axios.get(`search?${search}`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })
}

export const getResponse = (body) => {
  return axios.post(`/chat/`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })
}

export const sendFeedbackApi = (body) => {
  return axios.post(`/message_feedback`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })
}

export const getUserInfoApi = (body) =>
  axios.post(`/user_info`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })

export const sendTermsApi = (body) =>
  axios.post(`/terms_of_use`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })

export const getSettingsAPI = () =>
  axios.get(`/settings`, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })

export const sendConversationFeedbackApi = (body) =>
  axios.post(`/conversation_feedback`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })
export const textToSpeechApi = (body) =>
  axios.post(`/text_to_speech`, body, {
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })
