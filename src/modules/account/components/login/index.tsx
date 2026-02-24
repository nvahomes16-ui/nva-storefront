import { login } from "@lib/data/customer"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import Input from "@modules/common/components/input"
import { useActionState } from "react"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Login = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(login, null)

  return (
    <div
      className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-sm border border-[#eeeae4]"
      data-testid="login-page"
    >
      {/* Heading */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-[#2d2a26]">
          Welcome Back
        </h1>
        <p className="text-sm text-[#6b665f] mt-2">
          Login using your email or phone number
        </p>
      </div>

      {/* Form */}
      <form className="w-full space-y-5" action={formAction}>
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          required
          data-testid="identifier-input"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          data-testid="password-input"
        />

        <ErrorMessage error={message} data-testid="login-error-message" />

        <SubmitButton
          data-testid="sign-in-button"
          className="w-full mt-2 bg-[#2d2a26] hover:bg-[#3a352f] text-white h-11 rounded-lg transition-all"
        >
          Sign In
        </SubmitButton>
      </form>

      {/* Footer */}
      <div className="text-center mt-6 text-sm text-[#6b665f]">
        Don’t have an account?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.REGISTER)}
          className="underline hover:text-[#2d2a26] transition-colors"
          data-testid="register-button"
        >
          Create one
        </button>
      </div>
    </div>
  )
}

export default Login