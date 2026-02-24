"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup, null)

  return (
    <div className="w-full max-w-md mx-auto" data-testid="register-page">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-[#2d2a26]">
          Create your account
        </h1>
        <p className="text-sm text-[#6b665f] mt-2">
          Join NVA.Homes and enjoy a cozy shopping experience ✨
        </p>
      </div>

      {/* Form */}
      <form className="w-full flex flex-col gap-y-4" action={formAction}>
        <Input
          label="First name"
          name="first_name"
          required
          autoComplete="given-name"
        />

        <Input
          label="Last name"
          name="last_name"
          required
          autoComplete="family-name"
        />

        <Input
          label="Email address"
          name="email"
          type="email"
          required
          autoComplete="email"
        />

        <Input
          label="Phone number (optional)"
          name="phone"
          type="tel"
          autoComplete="tel"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          required
          autoComplete="new-password"
        />

        <ErrorMessage error={message} />

        <SubmitButton
          className="w-full mt-4 bg-[#2d2a26] hover:bg-[#3a352f] text-white h-11 rounded-md transition"
          data-testid="register-button"
        >
          Create Account
        </SubmitButton>
      </form>

      {/* Switch to login */}
      <div className="text-center mt-6 text-sm text-[#6b665f]">
        Already have an account?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline hover:text-[#2d2a26] transition"
        >
          Sign in
        </button>
      </div>

      {/* Legal */}
      <div className="text-xs text-center mt-8 text-[#8c857c] leading-relaxed">
        By creating an account, you agree to our{" "}
        <LocalizedClientLink href="/privacy-policy" className="underline">
          Privacy Policy
        </LocalizedClientLink>{" "}
        and{" "}
        <LocalizedClientLink href="/terms-of-service" className="underline">
          Terms of Service
        </LocalizedClientLink>.
      </div>
    </div>
  )
}

export default Register