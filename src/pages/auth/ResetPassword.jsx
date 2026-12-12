import { useState } from 'react'
import { useFormik } from 'formik'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { FiKey } from 'react-icons/fi'
import {
  Alert,
  AuthFooter,
  AuthHeader,
  Button,
  FormCard,
  InfoBox,
  OtpInput,
  PasswordInput,
} from '../../components/ui'
import { resetPassword } from '../../services/authService'
import getErrorMessage from '../../utils/getErrorMessage'
import { getFieldError } from '../../utils/formHelpers'
import { resetPasswordSchema } from '../../utils/validationSchemas'

export default function ResetPassword() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const email = state?.email
  const [apiError, setApiError] = useState('')

  const formik = useFormik({
    initialValues: { otp: ['', '', '', ''], newPassword: '', confirmNewPassword: '' },
    validationSchema: resetPasswordSchema,
    onSubmit: async (values) => {
      setApiError('')
      try {
        const res = await resetPassword({
          email,
          otp: values.otp.join(''),
          newPassword: values.newPassword,
          confirmNewPassword: values.confirmNewPassword,
        })
        navigate('/login', {
          state: { message: res.message || 'Password reset successfully. Please log in.' },
        })
      } catch (error) {
        setApiError(getErrorMessage(error))
      }
    },
  })

  if (!email) return <Navigate to="/forget-password" replace />

  return (
    <>
      <AuthHeader
        badgeIcon={FiKey}
        badge="Security Verification"
        title="Reset Your Password"
        description="Enter the 4-digit code we sent to your email and choose a new secure password for your vault."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        {state?.message && !apiError && <Alert type="success">{state.message}</Alert>}
        {apiError && <Alert type="error">{apiError}</Alert>}

        <InfoBox email={email} action={<span className="text-success">Code sent</span>} />

        <OtpInput
          value={formik.values.otp}
          onChange={(next) => formik.setFieldValue('otp', next)}
          error={formik.submitCount > 0 ? formik.errors.otp : undefined}
        />

        <PasswordInput
          label="New password"
          name="newPassword"
          placeholder="At least 8 characters"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'newPassword')}
        />

        <PasswordInput
          label="Confirm new password"
          name="confirmNewPassword"
          placeholder="Repeat your new password"
          value={formik.values.confirmNewPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'confirmNewPassword')}
        />

        <Button type="submit" icon={FiKey} loading={formik.isSubmitting}>
          Reset Password
        </Button>

        <AuthFooter text="Remember your credentials?" linkText="Sign In" to="/login" />
      </FormCard>
    </>
  )
}