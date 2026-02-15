"use client";
import { useState, useEffect } from "react";
import type React from "react";

import { login } from "@/modules/auth/common/repositories/authRepository";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  initiateGoogleLogin,
  handleGoogleCallback,
} from "../common/services/authService";
import { useSearchParams } from "next/navigation";
import { useUser } from "@/modules/client/users/hooks/useUser";
import Image from "next/image";
import { FaLock, FaEnvelope, FaGoogle } from "react-icons/fa";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login: authLogin } = useAuth();
  const { fetchUserInfo } = useUser();
  const searchParams = useSearchParams();

  // Xử lý callback từ Google
  useEffect(() => {
    const token = searchParams.get("token");
    const error = searchParams.get("error");

    if (error) {
      toast.error("Đăng nhập Google thất bại. Vui lòng thử lại.");
      return;
    }

    if (token) {
      handleGoogleCallback(token)
        .then((response) => {
          authLogin(response.token);
          fetchUserInfo();
          toast.success("Đăng nhập Google thành công!");
        })
        .catch((error) => {
          console.error("Lỗi xử lý callback Google:", error);
          toast.error("Đăng nhập Google thất bại. Vui lòng thử lại.");
        });
    }
  }, [searchParams]);

  /**
   * ✅ Xử lý sự kiện submit form đăng nhập
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setIsLoggingIn(true);

    try {
      const response = await login({ email, password });

      // 🛠️ Kiểm tra role của người dùng, nếu không có thì gán mặc định là "user"
      // const userRole = response.role || "user"

      // Lưu token và role vào state thông qua AuthContext
      authLogin(response.token);

      // Lấy thông tin người dùng sau khi đăng nhập
      await fetchUserInfo();

      toast.success("Đăng nhập thành công!");
    } catch (error: any) {
      console.error("❌ Lỗi đăng nhập:", error);

      // Hiển thị thông báo chi tiết khi đăng nhập thất bại
      if (error.response && error.response.data) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Đăng nhập thất bại, vui lòng kiểm tra lại thông tin.");
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogin = () => {
    initiateGoogleLogin();
  };

  return (
    <div className="flex justify-center items-cente container mx-auto px-4 bg-gray-50">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-r from-[#D7031A] to-[#b50215] p-6 text-white text-center">
          <h2 className="text-2xl font-bold">Đăng Nhập</h2>
          <p className="text-white/80 text-sm mt-1">Chào mừng trở lại</p>
        </div>

        <div className="p-8">
          {/* Social login buttons */}
          <div className="grid grid-cols-1 gap-4 mb-6">
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="w-full py-3 px-4 flex items-center justify-center gap-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <FaGoogle className="text-[#DB4437]" />
              <span className="font-medium">Đăng nhập bằng Google</span>
            </button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-500 font-medium">
                Hoặc đăng nhập bằng email
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1 text-sm"
              >
                Email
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
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-gray-700 font-medium mb-1 text-sm"
              >
                Mật khẩu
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
                  required
                  className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D7031A] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 text-[#D7031A] focus:ring-[#D7031A] border-gray-300 rounded"
                />
                <span className="ml-2 text-gray-700 text-sm">Ghi nhớ tôi</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-[#D7031A] hover:text-[#b50215] text-sm font-medium transition-colors"
              >
                Quên mật khẩu?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className={`w-full py-3 rounded-lg text-white font-medium text-base mt-6 ${isLoggingIn
                  ? "bg-opacity-70 cursor-not-allowed"
                  : "hover:bg-[#b50215] transition-colors shadow-md"
                } bg-gradient-to-r from-[#D7031A] to-[#b50215]`}
            >
              {isLoggingIn ? (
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
                  Đang đăng nhập...
                </span>
              ) : (
                "Đăng nhập"
              )}
            </button>
          </form>

          <p className="text-center mt-6 text-gray-600">
            Bạn chưa có tài khoản?{" "}
            <Link href="/register" className="text-[#D7031A] hover:text-[#b50215] font-medium">
              Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
