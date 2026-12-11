import { useFormik } from 'formik'
import { FiMail, FiStar, FiUser, FiUserPlus } from 'react-icons/fi'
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

export default function Register() {
  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agree: false,
    },
    onSubmit: (values) => {
      console.log(values)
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
        <Input
          label="Full name"
          icon={FiUser}
          name="fullName"
          placeholder="Sarah Connor"
          value={formik.values.fullName}
          onChange={formik.handleChange}
        />

        <Input
          label="Email address"
          icon={FiMail}
          type="email"
          name="email"
          placeholder="you@domain.com"
          value={formik.values.email}
          onChange={formik.handleChange}
        />

        <PasswordInput
          label="Password"
          name="password"
          placeholder="At least 8 characters"
          value={formik.values.password}
          onChange={formik.handleChange}
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          placeholder="Repeat your password"
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
        />

        <Checkbox name="agree" checked={formik.values.agree} onChange={formik.handleChange}>
          I agree to LinkVault's Terms of Service and Privacy Policy.
        </Checkbox>

        <Button type="submit" icon={FiUserPlus}>
          Create Account
        </Button>

        <Divider text="Or sign up with" />
        <SocialButtons />

        <AuthFooter text="Already have an account?" linkText="Sign In" to="/login" />
      </FormCard>
    </>
  )
}