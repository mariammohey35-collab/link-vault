export default function getErrorMessage(error) {
  const data = error.response?.data
  const message = data?.message ?? data?.error

  if (Array.isArray(message)) return message.join(', ')
  if (typeof message === 'string') return message
  if (error.request) return 'Network error. Please check your connection.'
  return 'Something went wrong. Please try again.'
}