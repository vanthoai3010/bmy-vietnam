"use client"
import { useState } from "react"
import type React from "react"
import { useAuth } from "@/modules/auth/common/hooks/useAuth"
import { checkEmailAPI } from "@/modules/auth/common/services/authService"
import validator from "validator"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { FaLock, FaEnvelope, FaUser } from "react-icons/fa"

const RegisterForm = () => {
  const { register, loading } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [validationError, setValidationError] = useState("")
  const [emailError, setEmailError] = useState("")
  const [fullName, setFullName] = useState("")
  const [fullNameError, setFullNameError] = useState("")

  // Kiểm tra định dạng email
  const isValidEmailFormat = (email: string): boolean => {
    const atIndex = email.indexOf("@")
    if (atIndex === -1) return false
    const domainPart = email.slice(atIndex + 1)
    return domainPart.includes(".")
  }

  // Kiểm tra email với API
  const checkEmail = async (email: string) => {
    try {
      const { isValid } = await checkEmailAPI(email)
      if (!isValid) {
        setEmailError("Email đã được sử dụng.")
      } else {
        setEmailError("")
      }
    } catch (error: any) {
      setEmailError("Lỗi kiểm tra email. Vui lòng thử lại.")
      console.error("Lỗi kiểm tra email:", error)
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value
    setEmail(newEmail)
    setEmailError("")
  }

  const handleEmailBlur = () => {
    if (!email) return
    if (!isValidEmailFormat(email)) {
      setEmailError("Email không hợp lệ")
      return
    }
    checkEmail(email)
  }

  const handleFullNameBlur = () => {
    if (!fullName) return
    setFullNameError("")
  }

  const validateForm = (): boolean => {
    if (!email) {
      setValidationError("Vui lòng nhập email.")
      return false
    }

    if (!isValidEmailFormat(email)) {
      setValidationError("Email không hợp lệ")
      return false
    }

    if (emailError) {
      setValidationError(emailError)
      return false
    }

    if (!validator.isLength(password, { min: 6 })) {
      setValidationError("Mật khẩu phải có ít nhất 6 ký tự.")
      return false
    }

    if (!validator.equals(password, confirmPassword)) {
      setValidationError("Mật khẩu xác nhận không khớp.")
      return false
    }

    setValidationError("")
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    try {
      await register(email, password, fullName)
      router.push("/login")
    } catch (error) {
      console.error("Registration error:", error)
    }
  }

  const handleFullNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFullName = e.target.value
    setFullName(newFullName)
    setFullNameError("")
  }

  return (
    <div className="flex justify-center items-center min-h-screen container mx-auto px-4 bg-gray-50">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-[#D7031A] to-[#b50215] p-6 text-white text-center">
          <h2 className="text-2xl font-bold">Đăng Ký Tài Khoản</h2>
          <p className="text-white/80 text-sm mt-1">Tham gia cùng chúng tôi</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="fullName" className="block text-gray-700 font-medium mb-1 text-sm">
                Họ tên <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Nhập họ tên của bạn"
                  value={fullName}
                  onChange={handleFullNameChange}
                  onBlur={handleFullNameBlur}
                  className={`w-full pl-10 p-3 border ${fullNameError ? "border-red-500" : "border-gray-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent`}
                  required
                />
              </div>
              {fullNameError && <p className="mt-1 text-sm text-red-500">{fullNameError}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-1 text-sm">
                Email <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="Nhập email của bạn"
                  value={email}
                  onChange={handleEmailChange}
                  onBlur={handleEmailBlur}
                  className={`w-full pl-10 p-3 border ${emailError ? "border-red-500" : "border-gray-300"} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent`}
                  required
                />
              </div>
              {emailError && <p className="mt-1 text-sm text-red-500">{emailError}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 font-medium mb-1 text-sm">
                Mật khẩu <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="Nhập mật khẩu của bạn"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-gray-700 font-medium mb-1 text-sm">
                Xác nhận mật khẩu <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Xác nhận mật khẩu của bạn"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent"
                  required
                />
              </div>
            </div>

            {validationError && (
              <p className="text-center text-red-500 text-sm">{validationError}</p>
            )}

            <button
              type="submit"
              disabled={loading || !!emailError}
              className={`w-full py-3 rounded-lg text-white font-medium text-base mt-6 ${loading || !!emailError
                  ? "bg-opacity-70 cursor-not-allowed"
                  : "hover:bg-[#b50215] transition-colors shadow-md"
                } bg-gradient-to-r from-[#D7031A] to-[#b50215]`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Đang đăng ký...
                </span>
              ) : (
                "Đăng ký"
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Đã có tài khoản?{" "}
            <Link href="/login" className="text-[#D7031A] hover:text-[#b50215] font-medium">
              Đăng nhập ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterForm
