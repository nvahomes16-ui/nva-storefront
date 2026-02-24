import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your NVA.Homes account.",
}

export default function Login() {
  return (
    <div className="min-h-screen bg-[#faf7f4] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-[#f0eae5]">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-[#2d2a26]">
            Welcome Back
          </h1>
          <p className="text-sm text-[#7a746f] mt-2">
            Sign in to continue shopping with NVA.Homes
          </p>
        </div>

        <LoginTemplate />
      </div>
    </div>
  )
}