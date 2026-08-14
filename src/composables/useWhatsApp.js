import { generateWhatsAppOrderLink, generateWhatsAppLink, getWhatsAppNumber } from '../utils/whatsapp'

/**
 * Composable for WhatsApp integration
 */
export function useWhatsApp() {
  function openOrderWhatsApp(order, type = 'primary') {
    const link = generateWhatsAppOrderLink(order, type)
    window.open(link, '_blank')
  }

  function openChat(message = '', type = 'primary') {
    const link = generateWhatsAppLink(message, type)
    window.open(link, '_blank')
  }

  function getPrimaryNumber() {
    return getWhatsAppNumber('primary')
  }

  function getSecondaryNumber() {
    return getWhatsAppNumber('secondary')
  }

  return {
    openOrderWhatsApp,
    openChat,
    getPrimaryNumber,
    getSecondaryNumber,
    generateWhatsAppOrderLink,
    generateWhatsAppLink
  }
}
