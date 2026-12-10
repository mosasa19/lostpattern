export function formatPrice(amount) {
  return `R${Number(amount).toLocaleString('en-ZA')}`
}

export function whatsappLink(number, message = '') {
  const digits = String(number).replace(/\D/g, '')
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${query}`
}

export function mailtoLink(email, subject, body) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function buildOrderSummary({
  bookTitle,
  name,
  phone,
  email,
  address,
  quantity,
  total,
  message,
}) {
  return [
    `Order — ${bookTitle}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    email ? `Email: ${email}` : null,
    `Delivery address: ${address}`,
    `Quantity: ${quantity}`,
    `Total: ${formatPrice(total)}`,
    message ? `Note: ${message}` : null,
  ]
    .filter(Boolean)
    .join('\n')
}

export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const el = document.createElement('textarea')
      el.value = text
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      const ok = document.execCommand('copy')
      el.remove()
      return ok
    } catch {
      return false
    }
  }
}
