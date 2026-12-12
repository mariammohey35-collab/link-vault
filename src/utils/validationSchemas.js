import * as Yup from 'yup'

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

const email = Yup.string().trim().email('Enter a valid email address').required('Email is required')

const strongPassword = (label) =>
  Yup.string()
    .required(`${label} is required`)
    .matches(
      PASSWORD_REGEX,
      'Min 8 characters with uppercase, lowercase, number and a special character (@$!%*?&)',
    )

const otp = Yup.array().test('otp-4-digits', 'Enter the 4-digit code', (digits) =>
  digits.every((d) => /^\d$/.test(d)),
)

export const loginSchema = Yup.object({
  email,
  password: Yup.string().required('Password is required'),
})

export const registerSchema = Yup.object({
  name: Yup.string().trim().required('Full name is required'),
  email,
  password: strongPassword('Password'),
  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords do not match'),
})

export const forgetPasswordSchema = Yup.object({ email })

export const otpSchema = Yup.object({ otp })

export const resetPasswordSchema = Yup.object({
  otp,
  newPassword: strongPassword('New password'),
  confirmNewPassword: Yup.string()
    .required('Please confirm your new password')
    .oneOf([Yup.ref('newPassword')], 'Passwords do not match'),
})