import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { playPopSound } from '../utils/audio'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart_items') || '[]'))

  // Getters
  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  )

  const isEmpty = computed(() => items.value.length === 0)

  // Actions
  function addItem(product, quantity = 1) {
    const existing = items.value.find(item => item.id === product.id && !item.bundleId)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        unit: product.unit,
        quantity,
        category: product.category,
        bundleId: null
      })
    }
    saveCart()
    playPopSound()
  }

  function addBundle(bundle) {
    // Add entire bundle as a single cart entry
    items.value.push({
      id: `bundle-${bundle.id}`,
      name: bundle.name,
      price: bundle.price,
      image: bundle.image,
      unit: 'paket',
      quantity: 1,
      category: 'bundle',
      bundleId: bundle.id,
      bundleItems: bundle.items
    })
    saveCart()
    playPopSound()
  }

  function updateQuantity(itemId, quantity) {
    const item = items.value.find(i => i.id === itemId)
    if (item) {
      if (quantity <= 0) {
        removeItem(itemId)
      } else {
        item.quantity = quantity
        saveCart()
      }
    }
  }

  function removeItem(itemId) {
    items.value = items.value.filter(i => i.id !== itemId)
    saveCart()
  }

  function clearCart() {
    items.value = []
    saveCart()
  }

  function saveCart() {
    localStorage.setItem('cart_items', JSON.stringify(items.value))
  }

  return {
    items, totalItems, subtotal, isEmpty,
    addItem, addBundle, updateQuantity, removeItem, clearCart
  }
})
