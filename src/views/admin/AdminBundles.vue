<template>
  <div>
    <h4 class="fw-bold mb-4">Kelola Paket / Bundle</h4>
    <div class="card p-4">
      <div class="d-flex justify-content-between mb-4">
        <h6 class="fw-semibold">Daftar Paket</h6>
        <button class="btn btn-primary btn-sm"><i class="bi bi-plus-lg me-2"></i>Tambah Paket</button>
      </div>
      <div class="row g-3">
        <div v-for="b in bundleStore.bundles" :key="b.id" class="col-md-6">
          <div class="card p-3">
            <h6 class="fw-bold">{{ b.name }}</h6>
            <p class="text-muted small mb-2">{{ b.description }}</p>
            <p class="fw-bold text-orange">{{ b.price > 0 ? formatRupiah(b.price) : 'Custom' }}</p>
            <div class="btn-group btn-group-sm">
              <button class="btn btn-outline-primary"><i class="bi bi-pencil me-1"></i>Edit</button>
              <button class="btn btn-outline-danger"><i class="bi bi-trash me-1"></i>Hapus</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useBundleStore } from '../../stores/bundleStore'
import { formatRupiah } from '../../utils/formatters'
const bundleStore = useBundleStore()
onMounted(() => { bundleStore.fetchBundles() })
</script>
