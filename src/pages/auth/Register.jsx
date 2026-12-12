import { useState } from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'
import { FiMail, FiStar, FiUser, FiUserPlus } from 'react-icons/fi'
import {
  Alert,
  AuthFooter,
  AuthHeader,
  Button,
  Checkbox,
  Divider,
  FormCard,
  Input,
  PasswordInput,
  SocialButtons,
} from '../../components/ui'
import { signup } from '../../services/authService'
import getErrorMessage from '../../utils/getErrorMessage'
import { getFieldError } from '../../utils/formHelpers'
import { registerSchema } from '../../utils/validationSchemas'

export default function Register() {
  const navigate = useNavigate()
  const [apiError, setApiError] = useState('')

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '', confirmPassword: '', agree: false },
    validationSchema: registerSchema,
    onSubmit: async (values) => {
      setApiError('')
      try {
        const res = await signup({
          name: values.name,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
        })
        navigate('/otp', { state: { email: values.email, message: res.message } })
      } catch (error) {
        setApiError(getErrorMessage(error))
      }
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiStar}
        badge="Free Vault Account"
        title="Create your account"
        description="Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        {apiError && <Alert type="error">{apiError}</Alert>}

        <Input
          label="Full name"
          icon={FiUser}
          name="name"
          placeholder="Sarah Connor"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'name')}
        />

        <Input
          label="Email address"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'email')}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="At least 8 characters"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'password')}
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          placeholder="Repeat your password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'confirmPassword')}
        />

        <Checkbox name="agree" checked={formik.values.agree} onChange={formik.handleChange}>
          I agree to LinkVault's Terms of Service and Privacy Policy.
        </Checkbox>

        <Button type="submit" icon={FiUserPlus} loading={formik.isSubmitting}>
          Create Account
        </Button>

        <Divider text="Or sign up with" />
        <SocialButtons />

        <AuthFooter text="Already have an account?" linkText="Sign In" to="/login" />
      </FormCard>
    </>
  )
}