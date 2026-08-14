<template>
  <div>
    <h4 class="fw-bold mb-4">Pengaturan</h4>
    <div class="row g-3">
      <div class="col-md-6">
        <div class="card p-4">
          <h6 class="fw-bold mb-3"><i class="bi bi-gear me-2"></i>Umum</h6>
          <div class="mb-3">
            <label class="form-label">Nama Aplikasi</label>
            <input type="text" class="form-control" :value="appName" disabled>
          </div>
          <div class="mb-3">
            <label class="form-label">WhatsApp Primary</label>
            <input type="text" class="form-control" :value="waPrimary" disabled>
          </div>
          <div class="mb-3">
            <label class="form-label">WhatsApp Secondary</label>
            <input type="text" class="form-control" :value="waSecondary" disabled>
          </div>
          <p class="text-muted small"><i class="bi bi-info-circle me-1"></i>Konfigurasi diatur melalui environment variables</p>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card p-4">
          <h6 class="fw-bold mb-3"><i class="bi bi-shield-check me-2"></i>Role & Permission</h6>
          <ul class="list-unstyled">
            <li class="mb-2"><span class="badge bg-danger me-2">ADMIN</span> Akses penuh ke semua fitur</li>
            <li class="mb-2"><span class="badge bg-warning text-dark me-2">CASHIER</span> Kelola pesanan, produk, customer</li>
            <li class="mb-2"><span class="badge bg-info me-2">CUSTOMER</span> Pesan produk, lihat status order</li>
          </ul>
          <p class="text-muted small"><i class="bi bi-info-circle me-1"></i>Authorization dikelola oleh backend</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const appName = import.meta.env.VITE_APP_NAME || 'Usaha Kecil Kecilan'
const waPrimary = import.meta.env.VITE_WHATSAPP_PRIMARY || '-'
const waSecondary = import.meta.env.VITE_WHATSAPP_SECONDARY || '-'
</script>
