<template>
  <div class="register-page min-vh-100 d-flex align-items-center" style="background:var(--ukk-cream)">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-5 col-lg-4">
          <div class="text-center mb-4">
            <span style="font-size:3rem">🍳</span>
            <h3 class="fw-bold mt-2">Daftar</h3>
            <p class="text-muted">Buat akun baru</p>
          </div>
          <div class="card">
            <div class="card-body p-4">
              <div v-if="authStore.error" class="alert alert-danger small">{{ authStore.error }}</div>
              <div v-if="success" class="alert alert-success small">Registrasi berhasil! Silakan login.</div>

              <div class="mb-3">
                <label class="form-label">Nama Lengkap</label>
                <input v-model="form.name" type="text" class="form-control" placeholder="Masukkan nama lengkap">
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" placeholder="Masukkan email">
              </div>
              <div class="mb-3">
                <label class="form-label">Nomor WhatsApp</label>
                <input v-model="form.phone" type="tel" class="form-control" placeholder="Contoh: 081234567890">
              </div>
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input v-model="form.password" type="password" class="form-control" placeholder="Minimal 8 karakter">
              </div>
              <div class="mb-4">
                <label class="form-label">Konfirmasi Password</label>
                <input v-model="form.password_confirmation" type="password" class="form-control" placeholder="Ulangi password">
              </div>

              <button class="btn btn-primary w-100 mb-3" :disabled="authStore.loading" @click="handleRegister">
                <span v-if="authStore.loading" class="spinner-border spinner-border-sm me-2"></span>
                Daftar
              </button>

              <p class="text-center text-muted small mb-0">
                Sudah punya akun? <router-link to="/login">Masuk</router-link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()
const success = ref(false)

const form = reactive({
  name: '', email: '', phone: '', password: '', password_confirmation: ''
})

async function handleRegister() {
  try {
    await authStore.register(form)
    success.value = true
  } catch {
    // Handled by store
  }
}

onMounted(() => { authStore.clearError() })
</script>
