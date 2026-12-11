import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FiKey, FiMail, FiSend } from 'react-icons/fi'
import { AuthHeader, BackLink, Button, FormCard, Input } from '../../components/ui'

export default function ForgetPassword() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: { email: '' },
    onSubmit: (values) => {
      console.log(values)
      navigate('/otp')
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiKey}
        badge="Password Recovery"
        title="Reset your password"
        description="Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        <Input
          label="Registered email"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <Button type="submit" icon={FiSend}>
          Send Verification Code
        </Button>

        <BackLink to="/login">Back to Sign In</BackLink>
      </FormCard>
    </>
  )
}