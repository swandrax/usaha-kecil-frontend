import { defineStore } from 'pinia'
import { ref } from 'vue'
import { aiApi } from '../api/aiApi'
import { mockDelay, isMockMode } from '../services/mockData'
import { generateId } from '../utils/formatters'

export const useAiStore = defineStore('ai', () => {
  const messages = ref([])
  const loading = ref(false)
  const sessionId = ref(generateId())
  const error = ref(null)

  async function sendMessage(message, role = 'customer') {
    const userMsg = {
      id: generateId(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    }
    messages.value.push(userMsg)
    loading.value = true
    error.value = null

    try {
      if (isMockMode()) {
        await mockDelay(1200)
        const aiResponse = {
          id: generateId(),
          role: 'assistant',
          content: getMockResponse(message),
          sources: [
            { title: 'Katalog Produk', type: 'product' },
            { title: 'FAQ', type: 'faq' }
          ],
          timestamp: new Date().toISOString()
        }
        messages.value.push(aiResponse)
        return aiResponse
      } else {
        const { data } = await aiApi.sendMessage({
          role,
          session_id: sessionId.value,
          message
        })
        const aiResponse = {
          id: generateId(),
          role: 'assistant',
          content: data.response || data.message,
          sources: data.sources || [],
          timestamp: new Date().toISOString()
        }
        messages.value.push(aiResponse)
        return aiResponse
      }
    } catch (err) {
      error.value = 'Gagal mengirim pesan. Silakan coba lagi.'
      throw err
    } finally {
      loading.value = false
    }
  }

  function clearConversation() {
    messages.value = []
    sessionId.value = generateId()
    error.value = null
  }

  function retryLast() {
    if (messages.value.length >= 1) {
      const lastUserMsg = [...messages.value].reverse().find(m => m.role === 'user')
      if (lastUserMsg) {
        // Remove last AI response
        const lastAiIdx = messages.value.findLastIndex(m => m.role === 'assistant')
        if (lastAiIdx > -1) messages.value.splice(lastAiIdx, 1)
        sendMessage(lastUserMsg.content)
      }
    }
  }

  return {
    messages, loading, sessionId, error,
    sendMessage, clearConversation, retryLast
  }
})

function getMockResponse(message) {
  const lower = message.toLowerCase()
  if (lower.includes('harga') || lower.includes('berapa')) {
    return 'Berikut harga produk kami:\n\n• Risol Mayo — Rp 3.000/pcs\n• Bakwan Sayur — Rp 2.000/pcs\n• Tempe Goreng — Rp 1.500/pcs\n• Tahu Isi — Rp 2.500/pcs\n• Pisang Goreng — Rp 2.000/pcs\n• Kolak Pisang — Rp 8.000/porsi\n\nUntuk paket Ramadan, harga mulai dari Rp 20.000. Ada yang ingin ditanyakan lagi? 😊'
  }
  if (lower.includes('paket') || lower.includes('ramadan') || lower.includes('bundle')) {
    return 'Kami punya beberapa paket Ramadan:\n\n🌙 **Paket Berbuka** (Rp 25.000) — 2 Risol + 2 Bakwan + 2 Tahu Isi + 1 Kolak\n🌙 **Paket Takjil** (Rp 20.000) — 4 Pisang Goreng + 4 Tempe + 1 Biji Salak\n🌙 **Paket Keluarga** (Rp 50.000) — Paket lengkap untuk 5-7 orang\n🌙 **Paket Custom** — Pilih sendiri sesuai selera!\n\nMau pesan yang mana? 😊'
  }
  if (lower.includes('pesan') || lower.includes('order') || lower.includes('cara')) {
    return 'Cara memesan sangat mudah:\n\n1. 📋 Pilih menu yang diinginkan\n2. 🛒 Masukkan ke keranjang\n3. 📝 Isi form pemesanan\n4. 📱 Konfirmasi via WhatsApp\n5. ✅ Tunggu konfirmasi dari kami\n\nPesanan bisa diambil sendiri (pickup) atau dikirim (delivery). Yuk langsung pesan! 🎉'
  }
  if (lower.includes('risol') || lower.includes('isi apa')) {
    return 'Risol Mayo kami berisi ragout sayuran (wortel, buncis, kentang) dengan saus mayo yang creamy. Dibalut kulit risol renyah yang gurih. Harga Rp 3.000/pcs. Mau pesan berapa? 😊'
  }
  if (lower.includes('budget') || lower.includes('50 ribu') || lower.includes('50000')) {
    return 'Dengan budget Rp 50.000, kamu bisa dapat:\n\n🎁 **Paket Keluarga** — Lengkap untuk 5-7 orang!\n\nAtau mix & match:\n• 5 Risol (Rp 15.000)\n• 5 Bakwan (Rp 10.000)\n• 5 Tempe (Rp 7.500)\n• 5 Pisang Goreng (Rp 10.000)\n• 1 Kolak (Rp 8.000)\n**Total: Rp 50.500**\n\nMau pilih yang mana? 😊'
  }
  return 'Terima kasih sudah bertanya! Kami menyediakan berbagai macam gorengan dan jajanan rumahan yang enak dan terjangkau. Silakan cek menu kami atau tanyakan produk spesifik yang kamu inginkan. Kami siap membantu! 😊🍳'
}
