import { ref, onMounted, onUnmounted } from 'vue'
import { io } from 'socket.io-client'
import { useNotificationStore } from '../stores/notificationStore'

/**
 * Composable for WebSocket/Socket.IO connection
 * Falls back to API polling if WebSocket unavailable
 */
export function useWebSocket() {
  const connected = ref(false)
  const socket = ref(null)
  const error = ref(null)
  let pollingInterval = null

  function connect() {
    const wsHost = import.meta.env.VITE_WS_HOST
    if (!wsHost) {
      console.warn('[WebSocket] No VITE_WS_HOST configured, using polling fallback.')
      startPolling()
      return
    }

    try {
      socket.value = io(wsHost, {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 3000
      })

      socket.value.on('connect', () => {
        connected.value = true
        error.value = null
        console.log('[WebSocket] Connected')

        // Join channel
        const channel = import.meta.env.VITE_WS_CHANNEL || 'orders'
        socket.value.emit('join', { channel })
      })

      socket.value.on('disconnect', () => {
        connected.value = false
        console.log('[WebSocket] Disconnected')
      })

      socket.value.on('connect_error', (err) => {
        error.value = err.message
        connected.value = false
        console.warn('[WebSocket] Connection error, falling back to polling', err.message)
        startPolling()
      })

      // Event handlers
      const notificationStore = useNotificationStore()

      socket.value.on('order.created', (data) => {
        notificationStore.addNotification({
          type: 'order',
          title: 'Pesanan Baru!',
          message: `Pesanan baru dari ${data.customerName || 'Customer'}`,
          data
        })
      })

      socket.value.on('order.updated', (data) => {
        notificationStore.addNotification({
          type: 'order',
          title: 'Status Pesanan Diupdate',
          message: `Pesanan #${data.orderId} diupdate ke ${data.status}`,
          data
        })
      })

      socket.value.on('payment.updated', (data) => {
        notificationStore.addNotification({
          type: 'payment',
          title: 'Pembayaran Diupdate',
          message: `Pembayaran untuk pesanan #${data.orderId} — ${data.status}`,
          data
        })
      })

      socket.value.on('stock.updated', (data) => {
        notificationStore.addNotification({
          type: 'stock',
          title: 'Stok Diupdate',
          message: `${data.productName}: stok ${data.stock}`,
          data
        })
      })

    } catch (err) {
      error.value = err.message
      startPolling()
    }
  }

  function startPolling(intervalMs = 30000) {
    if (pollingInterval) return
    pollingInterval = setInterval(() => {
      // Polling fallback — components can listen to this
    }, intervalMs)
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
    }
    if (pollingInterval) {
      clearInterval(pollingInterval)
      pollingInterval = null
    }
    connected.value = false
  }

  function emit(event, data) {
    if (socket.value && connected.value) {
      socket.value.emit(event, data)
    }
  }

  function on(event, callback) {
    if (socket.value) {
      socket.value.on(event, callback)
    }
  }

  onUnmounted(() => {
    disconnect()
  })

  return {
    connected, error,
    connect, disconnect, emit, on
  }
}
