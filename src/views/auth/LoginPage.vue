<template>
  <div class="login-page min-vh-100 d-flex align-items-center" style="background:var(--ukk-cream)">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-5 col-lg-4">
          <div class="text-center mb-4">
            <span style="font-size:3rem">🍳</span>
            <h3 class="fw-bold mt-2">Masuk</h3>
            <p class="text-muted">Masuk ke akun Usaha Kecil Kecilan</p>
          </div>

          <div class="card">
            <div class="card-body p-4">
              <div v-if="authStore.error" class="alert alert-danger small">{{ authStore.error }}</div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="email" type="email" class="form-control" placeholder="Masukkan email" @keydown.enter="handleLogin">
              </div>

              <div class="mb-3">
                <label class="form-label">Password</label>
                <div class="input-group">
                  <input v-model="password" :type="showPass ? 'text' : 'password'" class="form-control" placeholder="Masukkan password" @keydown.enter="handleLogin">
                  <button class="btn btn-outline-secondary" type="button" @click="showPass = !showPass">
                    <i :class="showPass ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                  </button>
                </div>
              </div>

              <div class="d-flex justify-content-between align-items-center mb-4">
                <div class="form-check">
                  <input v-model="remember" class="form-check-input" type="checkbox" id="remember">
                  <label class="form-check-label small" for="remember">Ingat saya</label>
                </div>
                <router-link to="/forgot-password" class="small text-decoration-none">Lupa password?</router-link>
              </div>

              <button class="btn btn-primary w-100 mb-3" :disabled="authStore.loading" @click="handleLogin">
                <span v-if="authStore.loading" class="spinner-border spinner-border-sm me-2"></span>
                Masuk
              </button>

              <p class="text-center text-muted small mb-0">
                Belum punya akun? <router-link to="/register">Daftar</router-link>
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
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const showPass = ref(false)
const remember = ref(false)

async function handleLogin() {
  try {
    await authStore.login({ email: email.value, password: password.value })
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } catch {
    // Error handled by store
  }
}

onMounted(() => {
  authStore.clearError()
})
</script>
