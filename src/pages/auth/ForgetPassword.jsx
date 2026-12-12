import { useState } from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FiKey, FiMail, FiSend } from 'react-icons/fi'
import { Alert, AuthHeader, BackLink, Button, FormCard, Input } from '../../components/ui'
import { forgotPassword } from '../../services/authService'
import getErrorMessage from '../../utils/getErrorMessage'
import { getFieldError } from '../../utils/formHelpers'
import { forgetPasswordSchema } from '../../utils/validationSchemas'

export default function ForgetPassword() {
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')

  const formik = useFormik({
    initialValues: { email: '' },
    validationSchema: forgetPasswordSchema,
    onSubmit: async (values) => {
      setApiError('')
      try {
        const res = await forgotPassword({ email: values.email })
        navigate('/reset-password', { state: { email: values.email, message: res.message } })
      } catch (error) {
        setApiError(getErrorMessage(error))
      }
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiKey}
        badge="Password Recovery"
        title="Reset your password"
        description="Forgot your password? Enter your email address and we will send you a 4-digit verification code to reset it."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        {apiError && <Alert type="error">{apiError}</Alert>}

        <Input
          label="Registered email"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'email')}
        />

        <Button type="submit" icon={FiSend} loading={formik.isSubmitting}>
          Send Verification Code
        </Button>

        <BackLink to="/login">Back to Sign In</BackLink>
      </FormCard>
    </>
  )
}