import { useFormik } from 'formik'
import { Link } from 'react-router-dom'
import { FiLogIn, FiMail, FiShield } from 'react-icons/fi'
import {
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

export default function Login() {
  const formik = useFormik({
    initialValues: { email: '', password: '', remember: false },
    onSubmit: (values) => {
      console.log(values)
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
        <Input
          label="Email address"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@example.com"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="••••••••"
          value={formik.values.password}
          onChange={formik.handleChange}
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

        <Button type="submit" icon={FiLogIn}>
          Sign In
        </Button>

        <Divider text="Or continue with" />
        <SocialButtons />

        <AuthFooter text="Don't have an account?" linkText="Create one now" to="/register" />
      </FormCard>
    </>
  )
}