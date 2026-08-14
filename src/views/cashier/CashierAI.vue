<template>
  <div class="cashier-ai py-2">
    <div class="row justify-content-center">
      <div class="col-lg-10">
        <div class="card" style="border-radius:var(--ukk-radius-xl);overflow:hidden">
          <div class="card-header bg-white p-3 border-bottom d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center gap-2">
              <div class="rounded-circle d-flex align-items-center justify-content-center" style="width:40px;height:40px;background:linear-gradient(135deg,var(--ukk-orange),var(--ukk-amber))">
                <i class="bi bi-robot text-white"></i>
              </div>
              <div>
                <h6 class="mb-0 fw-bold">AI Assistant (Kasir)</h6>
                <small class="text-muted">Tanya tentang pesanan, stok, dan operasional</small>
              </div>
            </div>
            <button class="btn btn-link text-muted" @click="aiStore.clearConversation()" title="Hapus percakapan">
              <i class="bi bi-trash3"></i>
            </button>
          </div>

          <div class="chat-messages" ref="chatContainer" style="height:400px">
            <div v-if="aiStore.messages.length === 0" class="text-center py-5">
              <div style="font-size:3rem" class="mb-3">🤖</div>
              <h5 class="fw-bold">Halo Kasir! Ada yang bisa dibantu?</h5>
              <p class="text-muted small mb-4">Tanyakan tentang pesanan hari ini, stok produk, atau data penjualan.</p>
              <div class="d-flex flex-wrap justify-content-center gap-2">
                <button v-for="q in quickQuestions" :key="q" class="btn btn-sm btn-outline-primary rounded-pill" @click="sendQuick(q)">
                  {{ q }}
                </button>
              </div>
            </div>
            <div v-for="msg in aiStore.messages" :key="msg.id">
              <div class="chat-bubble" :class="msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'">
                <div style="white-space:pre-line">{{ msg.content }}</div>
              </div>
            </div>
            <div v-if="aiStore.loading" class="chat-bubble chat-bubble-ai">
              <div class="typing-indicator"><span></span><span></span><span></span></div>
            </div>
          </div>

          <div class="chat-input-area">
            <div class="d-flex gap-2">
              <input v-model="message" type="text" class="form-control" placeholder="Ketik pertanyaan..." @keydown.enter="sendMessage" :disabled="aiStore.loading">
              <button class="btn btn-primary px-3" @click="sendMessage" :disabled="!message.trim() || aiStore.loading">
                <i class="bi bi-send-fill"></i>
              </button>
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
  'Produk terlaris hari ini',
  'Pesanan pending',
  'Stok yang hampir habis',
  'Total penjualan hari ini',
  'Bundle terpopuler'
]

async function sendMessage() {
  if (!message.value.trim() || aiStore.loading) return
  const msg = message.value
  message.value = ''
  await aiStore.sendMessage(msg, 'cashier')
  scrollToBottom()
}

function sendQuick(q) { message.value = q; sendMessage() }
function scrollToBottom() {
  nextTick(() => { if (chatContainer.value) chatContainer.value.scrollTop = chatContainer.value.scrollHeight })
}
watch(() => aiStore.messages.length, () => scrollToBottom())
</script>
