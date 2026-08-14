<template>
  <div>
    <h4 class="fw-bold mb-4">Kelola Customer</h4>
    <div class="card p-4">
      <div class="d-flex justify-content-between mb-4">
        <div class="input-group" style="max-width:400px">
          <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
          <input type="text" class="form-control" placeholder="Cari customer...">
        </div>
      </div>
      <div class="empty-state py-4">
        <div class="empty-state-icon">👥</div>
        <h6 class="empty-state-title">Data customer akan dimuat dari API</h6>
        <p class="empty-state-text">Hubungkan ke backend untuk melihat data customer</p>
      </div>
    </div>
  </div>
</template>
