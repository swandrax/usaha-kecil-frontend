<template>
  <div class="ai-chat-page py-4">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <div class="card" style="border-radius:var(--ukk-radius-xl);overflow:hidden">
            <!-- Header -->
            <div class="card-header bg-white p-3 border-bottom d-flex align-items-center justify-content-between">
              <div class="d-flex align-items-center gap-2">
                <div class="rounded-circle d-flex align-items-center justify-content-center" style="width:40px;height:40px;background:linear-gradient(135deg,var(--ukk-orange),var(--ukk-amber))">
                  <i class="bi bi-robot text-white"></i>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">AI Assistant</h6>
                  <small class="text-muted">Tanya tentang menu, harga, paket, & lainnya</small>
                </div>
              </div>
              <button class="btn btn-link text-muted" @click="clearChat" title="Hapus percakapan">
                <i class="bi bi-trash3"></i>
              </button>
            </div>

            <!-- Messages -->
            <div class="chat-messages" ref="chatContainer" style="height:450px">
              <!-- Welcome -->
              <div v-if="aiStore.messages.length === 0" class="text-center py-5">
                <div style="font-size:3rem" class="mb-3">🤖</div>
                <h5 class="fw-bold">Halo! Ada yang bisa dibantu?</h5>
                <p class="text-muted small mb-4">Tanyakan tentang menu, harga, paket Ramadan, atau cara memesan.</p>
                <div class="d-flex flex-wrap justify-content-center gap-2">
                  <button v-for="q in quickQuestions" :key="q" class="btn btn-sm btn-outline-primary rounded-pill" @click="sendQuick(q)">
                    {{ q }}
                  </button>
                </div>
              </div>

              <!-- Chat Bubbles -->
              <div v-for="msg in aiStore.messages" :key="msg.id">
                <div class="chat-bubble" :class="msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'">
                  <div style="white-space:pre-line">{{ msg.content }}</div>
                </div>
                <!-- Sources -->
                <div v-if="msg.sources?.length" class="mb-3 ms-2">
                  <small class="text-muted fw-semibold">Sumber:</small>
                  <span v-for="src in msg.sources" :key="src.title" class="badge bg-light text-muted ms-1 small">
                    {{ src.title }}
                  </span>
                </div>
              </div>

              <!-- Typing indicator -->
              <div v-if="aiStore.loading" class="chat-bubble chat-bubble-ai">
                <div class="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>

            <!-- Input -->
            <div class="chat-input-area">
              <div class="d-flex gap-2">
                <input
                  v-model="message"
                  type="text"
                  class="form-control"
                  placeholder="Ketik pertanyaan..."
                  @keydown.enter="sendMessage"
                  :disabled="aiStore.loading"
                >
                <button class="btn btn-primary px-3" @click="sendMessage" :disabled="!message.trim() || aiStore.loading">
                  <i class="bi bi-send-fill"></i>
                </button>
              </div>
              <div class="d-flex justify-content-between mt-2">
                <small class="text-muted">Tekan Enter untuk mengirim</small>
                <button v-if="aiStore.messages.length > 0" class="btn btn-link btn-sm text-muted p-0" @click="aiStore.retryLast()">
                  <i class="bi bi-arrow-clockwise me-1"></i>Coba lagi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, watch } from 'vue'
import { useAiStore } from '../../stores/aiStore'

const aiStore = useAiStore()
const message = ref('')
const chatContainer = ref(null)

const quickQuestions = [
  'Daftar harga',
  'Paket Ramadan',
  'Cara pesan',
  'Isi risol',
  'Budget 50 ribu'
]

async function sendMessage() {
  if (!message.value.trim() || aiStore.loading) return
  const msg = message.value
  message.value = ''
  await aiStore.sendMessage(msg, 'customer')
  scrollToBottom()
}

function sendQuick(q) {
  message.value = q
  sendMessage()
}

function clearChat() {
  aiStore.clearConversation()
}

function scrollToBottom() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

watch(() => aiStore.messages.length, () => {
  scrollToBottom()
})
</script>
