<template>
  <div class="forgot-page min-vh-100 d-flex align-items-center" style="background:var(--ukk-cream)">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-5 col-lg-4">
          <div class="text-center mb-4">
            <span style="font-size:3rem">🔑</span>
            <h3 class="fw-bold mt-2">Lupa Password</h3>
            <p class="text-muted">Masukkan email untuk reset password</p>
          </div>
          <div class="card">
            <div class="card-body p-4">
              <div v-if="authStore.error" class="alert alert-danger small">{{ authStore.error }}</div>
              <div v-if="sent" class="alert alert-success small">Link reset password telah dikirim ke email Anda.</div>

              <div class="mb-4">
                <label class="form-label">Email</label>
                <input v-model="email" type="email" class="form-control" placeholder="Masukkan email terdaftar" @keydown.enter="handleSubmit">
              </div>

              <button class="btn btn-primary w-100 mb-3" :disabled="authStore.loading" @click="handleSubmit">
                <span v-if="authStore.loading" class="spinner-border spinner-border-sm me-2"></span>
                Kirim Link Reset
              </button>

              <p class="text-center small mb-0">
                <router-link to="/login">Kembali ke Login</router-link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()
const email = ref('')
const sent = ref(false)

async function handleSubmit() {
  try {
    await authStore.forgotPassword(email.value)
    sent.value = true
  } catch {
    // Handled by store
  }
}

onMounted(() => { authStore.clearError() })
</script>
