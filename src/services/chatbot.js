import { api } from './api.js'

export const chatbotService = {
  async sendMessage({ message }) {
    const { data } = await api.post('/api/chatbot/message', { message })
    return data
  },
  async getHistory(userId) {
    const { data } = await api.get(`/api/chatbot/history/${userId}`)
    return data
  },
  async getDiseases() {
    const { data } = await api.get('/api/chatbot/diseases')
    return data
  },
  async getDisease(diseaseId) {
    const { data } = await api.get(`/api/chatbot/disease/${diseaseId}`)
    return data
  },
  async symptomCheck(payload) {
    const { data } = await api.post('/api/chatbot/symptom-check', payload)
    return data
  }
}

