import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([])
  const unreadCount = ref(0)
  const pushEnabled = ref(localStorage.getItem('pushEnabled') === 'true')

  function addNotification(notification) {
    notifications.value.unshift({
      id: Date.now(),
      ...notification,
      read: false,
      timestamp: new Date().toISOString()
    })
    unreadCount.value++

    if (pushEnabled.value && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title || 'Usaha Kecil Kecilan', {
        body: notification.message || notification.body,
        icon: '/favicon.svg'
      })
    }
  }

  function markAsRead(id) {
    const notif = notifications.value.find(n => n.id === id)
    if (notif && !notif.read) {
      notif.read = true
      unreadCount.value = Math.max(0, unreadCount.value - 1)
    }
  }

  function markAllRead() {
    notifications.value.forEach(n => { n.read = true })
    unreadCount.value = 0
  }

  function clearAll() {
    notifications.value = []
    unreadCount.value = 0
  }

  async function requestPushPermission() {
    if (!('Notification' in window)) {
      alert('Browser Anda tidak mendukung push notification.')
      return false
    }

    const permission = await Notification.requestPermission()
    if (permission === 'granted') {
      pushEnabled.value = true
      localStorage.setItem('pushEnabled', 'true')
      
      // Mock: Send a welcome notification
      addNotification({
        title: 'Notifikasi Aktif',
        message: 'Anda akan menerima update pesanan dan promo terbaru.'
      })
      
      return true
    } else {
      pushEnabled.value = false
      localStorage.setItem('pushEnabled', 'false')
      return false
    }
  }

  return {
    notifications, unreadCount, pushEnabled,
    addNotification, markAsRead, markAllRead, clearAll, requestPushPermission
  }
})
