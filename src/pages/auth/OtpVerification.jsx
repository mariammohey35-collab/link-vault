import { useFormik } from 'formik'
import { Link, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiShield } from 'react-icons/fi'
import {
  AuthHeader,
  BackLink,
  Button,
  FormCard,
  InfoBox,
  OtpInput,
} from '../../components/ui'

export default function OtpVerification() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: { otp: ['', '', '', '', '', ''] },
    onSubmit: (values) => {
      console.log(values)
      navigate('/reset-password')
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiShield}
        badge="Identity Verification"
        title="Enter verification code"
        description="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        <InfoBox
          email="alex@example.com"
          action={
            <Link to="/forget-password" className="text-accent">
              Change
            </Link>
          }
        />

        <OtpInput
          value={formik.values.otp}
          onChange={(next) => formik.setFieldValue('otp', next)}
        />

        <p className="rounded-lg bg-field py-field text-center text-label text-text-muted">
          Didn't get a code? Resend in 00:36
        </p>

        <Button type="submit" icon={FiCheckCircle}>
          Verify & Continue
        </Button>

        <BackLink to="/forget-password">Back to Request Code</BackLink>
      </FormCard>
    </>
  )
}