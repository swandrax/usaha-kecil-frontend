<template>
  <div>
    <h4 class="fw-bold mb-4">Kelola Produk</h4>
    <div class="card p-4">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div class="d-flex gap-2 flex-grow-1" style="max-width:400px">
          <div class="input-group">
            <span class="input-group-text bg-white"><i class="bi bi-search"></i></span>
            <input v-model="search" type="text" class="form-control" placeholder="Cari produk...">
          </div>
        </div>
        <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addProductModal">
          <i class="bi bi-plus-lg me-2"></i>Tambah Produk
        </button>
      </div>

      <div class="table-responsive">
        <table class="table table-hover align-middle">
          <thead class="table-light">
            <tr>
              <th>Produk</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in filteredProducts" :key="p.id">
              <td>
                <div class="d-flex align-items-center gap-3">
                  <div v-if="p.image" class="rounded overflow-hidden" style="width:40px; height:40px;">
                    <img :src="p.image" class="w-100 h-100 object-fit-cover" />
                  </div>
                  <div v-else class="rounded bg-light d-flex align-items-center justify-content-center text-muted" style="width:40px; height:40px; font-size:1.5rem">
                    {{ getEmoji(p.category) }}
                  </div>
                  <strong>{{ p.name }}</strong>
                </div>
              </td>
              <td><span class="badge bg-light text-muted">{{ p.category }}</span></td>
              <td>{{ formatRupiah(p.price) }}</td>
              <td>{{ p.stock }} {{ p.unit }}</td>
              <td>
                <span class="badge" :class="p.available ? 'bg-success' : 'bg-danger'">
                  {{ p.available ? 'Tersedia' : 'Habis' }}
                </span>
              </td>
              <td>
                <div class="btn-group btn-group-sm">
                  <button class="btn btn-outline-primary"><i class="bi bi-pencil"></i></button>
                  <button class="btn btn-outline-danger"><i class="bi bi-trash"></i></button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="filteredProducts.length === 0" class="empty-state py-4">
        <div class="empty-state-icon">📦</div>
        <h6 class="empty-state-title">Tidak ada produk</h6>
      </div>
    </div>

    <!-- Modal Tambah Produk -->
    <div class="modal fade" id="addProductModal" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title fw-bold">Tambah Produk</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <!-- Image Upload Mock -->
            <div class="mb-4">
              <label class="form-label">Foto Produk</label>
              <div 
                class="border rounded-3 p-4 text-center" 
                style="border-style: dashed !important; cursor: pointer; background: var(--ukk-gray-50); position: relative;"
                @click="triggerFileInput"
                @dragover.prevent
                @drop.prevent="handleDrop"
              >
                <div v-if="previewImage" class="position-absolute top-0 start-0 w-100 h-100 p-2">
                  <img :src="previewImage" class="w-100 h-100 object-fit-cover rounded" />
                  <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-3" @click.stop="previewImage = null">
                    <i class="bi bi-x"></i>
                  </button>
                </div>
                <div v-else>
                  <i class="bi bi-cloud-arrow-up text-muted" style="font-size: 2.5rem;"></i>
                  <p class="mt-2 mb-1 text-muted fw-semibold">Klik atau Drag foto ke sini</p>
                  <p class="small text-muted mb-0">Format: JPG, PNG (Max. 2MB)</p>
                </div>
                <input type="file" ref="fileInput" class="d-none" accept="image/*" @change="handleFileChange">
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Nama Produk</label>
              <input type="text" class="form-control" placeholder="Misal: Tahu Isi Spesial">
            </div>
            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">Kategori</label>
                <select class="form-select">
                  <option>Gorengan</option>
                  <option>Lontong</option>
                  <option>Minuman</option>
                </select>
              </div>
              <div class="col-md-6 mb-3">
                <label class="form-label">Harga</label>
                <input type="number" class="form-control" placeholder="0">
              </div>
            </div>
            <div class="mb-3">
              <label class="form-label">Deskripsi Singkat</label>
              <textarea class="form-control" rows="2" placeholder="Deskripsi produk..."></textarea>
            </div>
          </div>
          <div class="modal-footer border-0 pt-0">
            <button type="button" class="btn btn-light" data-bs-dismiss="modal">Batal</button>
            <button type="button" class="btn btn-primary" data-bs-dismiss="modal" @click="saveProductMock">Simpan Produk</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProductStore } from '../../stores/productStore'
import { formatRupiah } from '../../utils/formatters'

const productStore = useProductStore()
const search = ref('')

// Image upload mock logic
const fileInput = ref(null)
const previewImage = ref(null)

function triggerFileInput() {
  fileInput.value.click()
}

function handleFileChange(event) {
  const file = event.target.files[0]
  if (file) createPreview(file)
}

function handleDrop(event) {
  const file = event.dataTransfer.files[0]
  if (file) createPreview(file)
}

function createPreview(file) {
  if (file.type.startsWith('image/')) {
    const reader = new FileReader()
    reader.onload = (e) => {
      previewImage.value = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

function saveProductMock() {
  // Mock saving product
  alert('Produk berhasil disimpan! (Mock)')
  previewImage.value = null
}

function getEmoji(category) {
  const map = { Gorengan: '🍳', Lontong: '🍙', Minuman: '🥤', Paket: '📦' }
  return map[category] || '🍽️'
}

const filteredProducts = computed(() => {
  if (!search.value) return productStore.products
  const q = search.value.toLowerCase()
  return productStore.products.filter(p => p.name.toLowerCase().includes(q))
})

onMounted(() => { productStore.fetchProducts() })
</script>
