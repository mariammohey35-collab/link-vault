import { useState } from 'react'
import { useFormik } from 'formik'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiShield } from 'react-icons/fi'
import {
  Alert,
  AuthHeader,
  BackLink,
  Button,
  FormCard,
  InfoBox,
  OtpInput,
} from '../../components/ui'
import { resendOtp, verifyOtp } from '../../services/authService'
import getErrorMessage from '../../utils/getErrorMessage'
import { otpSchema } from '../../utils/validationSchemas'

export default function OtpVerification() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const email = state?.email

  const [apiError, setApiError] = useState('')
  const [success, setSuccess] = useState(state?.message || '')
  const [remaining, setRemaining] = useState(null)
  const [blocked, setBlocked] = useState(false)
  const [resending, setResending] = useState(false)

  const formik = useFormik({
    initialValues: { otp: ['', '', '', ''] },
    validationSchema: otpSchema,
    onSubmit: async (values) => {
      setApiError('')
      setSuccess('')
      try {
        const res = await verifyOtp({ email, otp: values.otp.join('') })
        navigate('/login', {
          state: { message: res.message || 'Account verified. You can now log in.' },
        })
      } catch (error) {
        setApiError(getErrorMessage(error))
      }
    },
  })

  const handleResend = async () => {
    setResending(true)
    setApiError('')
    setSuccess('')
    try {
      const res = await resendOtp({ email })
      setSuccess(res.message || 'A new code has been sent to your email.')
      if (res.remainingAttempts !== undefined) setRemaining(res.remainingAttempts)
    } catch (error) {
      setApiError(getErrorMessage(error))
      if (error.response?.status === 429) setBlocked(true)
    } finally {
      setResending(false)
    }
  }

  if (!email) return <Navigate to="/register" replace />

  return (
    <>
      <AuthHeader
        badgeIcon={FiShield}
        badge="Identity Verification"
        title="Enter verification code"
        description="We sent a 4-digit confirmation code to your email. Enter it below to verify your account."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        {success && <Alert type="success">{success}</Alert>}
        {apiError && <Alert type="error">{apiError}</Alert>}

        <InfoBox
          email={email}
          action={
            <Link to="/register" className="text-accent">
              Change
            </Link>
          }
        />

        <OtpInput
          value={formik.values.otp}
          onChange={(next) => formik.setFieldValue('otp', next)}
          error={formik.submitCount > 0 ? formik.errors.otp : undefined}
        />

        <div className="flex flex-col items-center gap-tiny rounded-lg bg-field py-field text-label text-text-muted">
          <p>
            Didn't get a code?{' '}
            <button
              type="button"
              onClick={handleResend}
              disabled={resending || blocked}
              className="font-semibold text-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              {resending ? 'Sending...' : 'Resend code'}
            </button>
          </p>
          {remaining !== null && !blocked && <p>Remaining attempts: {remaining}</p>}
          {blocked && <p>Resend is disabled. Please try again after 1 hour.</p>}
        </div>

        <Button type="submit" icon={FiCheckCircle} loading={formik.isSubmitting}>
          Verify & Continue
        </Button>

        <BackLink to="/register">Back to Sign Up</BackLink>
      </FormCard>
    </>
  )
}