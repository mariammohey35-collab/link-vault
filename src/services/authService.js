import api from './api'

const post = async (url, body) => {
  const { data } = await api.post(url, body)
  return data
}

export const signup = (body) => post('/auth/signup', body)
export const verifyOtp = (body) => post('/auth/verify-otp', body)
export const resendOtp = (body) => post('/auth/resend-otp', body)
export const login = (body) => post('/auth/login', body)
export const forgotPassword = (body) => post('/auth/forgot-password', body)
export const resetPassword = (body) => post('/auth/reset-password', body)