import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FiKey } from 'react-icons/fi'
import {
  AuthFooter,
  AuthHeader,
  Button,
  FormCard,
  InfoBox,
  PasswordInput,
} from '../../components/ui'

export default function ResetPassword() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: { newPassword: '', confirmPassword: '' },
    onSubmit: (values) => {
      console.log(values)
      navigate('/login')
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiKey}
        badge="Security Verification"
        title="Reset Your Password"
        description="Enter your 6-digit OTP code and choose a new secure password for your vault."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        <InfoBox
          email="alex@example.com"
          action={<span className="text-success">Verified Email</span>}
        />

        <PasswordInput
          label="New password"
          name="newPassword"
          placeholder="At least 8 characters"
          value={formik.values.newPassword}
          onChange={formik.handleChange}
        />

        <PasswordInput
          label="Confirm new password"
          name="confirmPassword"
          placeholder="Repeat your new password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />

        <Button type="submit" icon={FiKey}>
          Reset Password
        </Button>

        <AuthFooter text="Remember your credentials?" linkText="Sign In" to="/login" />
      </FormCard>
    </>
  )
}