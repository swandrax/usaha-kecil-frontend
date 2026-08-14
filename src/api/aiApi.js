import api from './axios'

export const aiApi = {
  sendMessage(payload) {
    return api.post('/ai/chat', payload)
  },

  // Streaming endpoint — returns raw response for SSE handling
  sendMessageStream(payload) {
    return api.post('/ai/chat/stream', payload, {
      responseType: 'text',
      headers: { 'Accept': 'text/event-stream' }
    })
  },

  getHistory(sessionId) {
    return api.get(`/ai/chat/history/${sessionId}`)
  },

  clearHistory(sessionId) {
    return api.delete(`/ai/chat/history/${sessionId}`)
  },

  getSources(sessionId, messageId) {
    return api.get(`/ai/chat/sources/${sessionId}/${messageId}`)
  }
}
