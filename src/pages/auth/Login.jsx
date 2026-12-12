import { useState } from 'react'
import { useFormik } from 'formik'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiLogIn, FiMail, FiShield } from 'react-icons/fi'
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
import { login } from '../../services/authService'
import { useAuthStore } from '../../store/authStore'
import getErrorMessage from '../../utils/getErrorMessage'
import { getFieldError } from '../../utils/formHelpers'
import { loginSchema } from '../../utils/validationSchemas'

export default function Login() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const setAccessToken = useAuthStore((s) => s.setAccessToken)
  const [apiError, setApiError] = useState('')

  const formik = useFormik({
    initialValues: { email: '', password: '', remember: false },
    validationSchema: loginSchema,
    onSubmit: async (values) => {
      setApiError('')
      try {
        const res = await login({ email: values.email, password: values.password })
        setAccessToken(res.accessToken)
        navigate('/home', { replace: true })
      } catch (error) {
        setApiError(getErrorMessage(error))
      }
    },
  })

  return (
    <>
      <AuthHeader
        badgeIcon={FiShield}
        badge="Secure Sign In"
        title="Welcome back"
        description="Sign in to your LinkVault account to access your saved links and collections."
      />

      <FormCard onSubmit={formik.handleSubmit}>
        {state?.message && !apiError && <Alert type="success">{state.message}</Alert>}
        {apiError && <Alert type="error">{apiError}</Alert>}

        <Input
          label="Email address"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'email')}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="••••••••"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={getFieldError(formik, 'password')}
          labelAction={
            <Link to="/forget-password" className="text-accent">
              Forgot password?
            </Link>
          }
        />

        <Checkbox
          name="remember"
          checked={formik.values.remember}
          onChange={formik.handleChange}
        >
          Remember me on this device
        </Checkbox>

        <Button type="submit" icon={FiLogIn} loading={formik.isSubmitting}>
          Sign In
        </Button>

        <Divider text="Or continue with" />
        <SocialButtons />

        <AuthFooter text="Don't have an account?" linkText="Create one now" to="/register" />
      </FormCard>
    </>
  )
}