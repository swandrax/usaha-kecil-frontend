<template>
  <div>
    <h4 class="fw-bold mb-4">Daftar Customer</h4>
    <div class="card p-4">
      <div class="input-group mb-4" style="max-width:400px">
        <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
        <input type="text" class="form-control" placeholder="Cari customer...">
      </div>
      <div class="empty-state py-4">
        <div class="empty-state-icon">👥</div>
        <h6 class="empty-state-title">Data customer akan dimuat dari API</h6>
      </div>
    </div>
  </div>
</template>
