<template>
  <div class="not-found min-vh-100 d-flex align-items-center justify-content-center" style="background:var(--ukk-cream)">
    <div class="text-center">
      <div style="font-size:6rem" class="mb-3">🔍</div>
      <h1 class="fw-bold" style="font-size:5rem;color:var(--ukk-gray-300)">404</h1>
      <h4 class="fw-bold mb-2">Halaman Tidak Ditemukan</h4>
      <p class="text-muted mb-4">Halaman yang Anda cari tidak tersedia.</p>
      <router-link to="/" class="btn btn-primary btn-lg px-5">
        <i class="bi bi-house me-2"></i>Kembali ke Beranda
      </router-link>
    </div>
  </div>
</template>
