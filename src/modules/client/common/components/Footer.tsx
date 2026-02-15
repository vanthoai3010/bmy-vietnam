'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaAngleRight } from 'react-icons/fa';

const Footer = () => {
  // Định nghĩa màu sắc sang trọng, đậm và tinh tế
  const darkBg = "#4a3a2c" // Nền đậm, sang trọng
  const darkBgLight = "#5a4835" // Nền đậm nhẹ hơn cho hover
  const accentColor = "#d4a76a" // Màu nhấn, vàng gỗ
  const textLight = "#ffffff" // Màu chữ trắng sáng
  const textHighlight = "#f9f0e3" // Màu chữ nhấn

  return (
    <footer className="relative">
      {/* Main footer section */}
      <div className="relative bg-[#071E22] text-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 py-16 relative z-10">
          {/* Main footer content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {/* Column 1: Logo and contact info */}
            <div className="flex flex-col items-start">
              <Link href="/" className="block mb-8 transition-opacity hover:opacity-90">
                <Image
                  src="/image/logo.png"
                  alt="Plywood BMY"
                  width={220}
                  height={220}
                  className="brightness-110"
                />
              </Link>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start">
                  <FaMapMarkerAlt className="text-[#d4a76a] mt-1 mr-3 flex-shrink-0" />
                  <span>Số 1 Nguyễn Trãi, Thanh Xuân, Hà Nội</span>
                </li>
                <li className="flex items-center">
                  <FaEnvelope className="text-[#d4a76a] mr-3 flex-shrink-0" />
                  <a href="mailto:info@plywoodbmy.com" className="hover:text-[#d4a76a] transition-colors">
                    info@plywoodbmy.com
                  </a>
                </li>
                <li className="flex items-center">
                  <FaPhone className="text-[#d4a76a] mr-3 flex-shrink-0" />
                  <a href="tel:+84999999999" className="hover:text-[#d4a76a] transition-colors">
                    0999 99 9999
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Services */}
            <div className="flex flex-col items-start">
              <h3 className="text-lg uppercase font-medium mb-6 font-inter relative">
                <span
                  className="font-inter"
                  style={{
                    background: 'linear-gradient(90deg, #EFD79D 0%, #AFC8DB 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                    display: 'inline-block',
                    fontWeight: 600,
                    letterSpacing: '0.7px',
                    textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px'
                  }}
                >
                  Sản phẩm
                </span>
                <div
                  className="absolute -bottom-2 left-0 h-[2px] rounded"
                  style={{
                    width: 64,
                    maxWidth: "100%",
                    background: "linear-gradient(90deg, #EFD79D 0%, #2E4850 100%)"
                  }}
                ></div>
              </h3>


              <ul className="space-y-3">
                <li>
                  <Link href="#" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Ván ép thông thường
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Ván ép chống ẩm
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Ván ép chống cháy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Ván ép công nghiệp
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Links */}
            <div className="flex flex-col items-start">
            <h3 className="text-lg uppercase font-medium mb-6 font-inter relative">
                <span
                  className="font-inter"
                  style={{
                    background: 'linear-gradient(90deg, #EFD79D 0%, #AFC8DB 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                    display: 'inline-block',
                    fontWeight: 600,
                    letterSpacing: '0.7px',
                    textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px'
                  }}
                >
                  Liên kết
                </span>
                <div
                  className="absolute -bottom-2 left-0 h-[2px] rounded"
                  style={{
                    width: 64,
                    maxWidth: "100%",
                    background: "linear-gradient(90deg, #EFD79D 0%, #2E4850 100%)"
                  }}
                ></div>
              </h3>

              <ul className="space-y-3">
                <li>
                  <Link href="/gioi-thieu" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Giới thiệu
                  </Link>
                </li>
                <li>
                  <Link href="/tin-tuc" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Tin tức
                  </Link>
                </li>
                <li>
                  <Link href="#" className="flex items-center text-white/80 hover:text-[#d4a76a] transition-colors group">
                    <FaAngleRight className="mr-2 text-[#d4a76a] group-hover:translate-x-1 transition-transform" />
                    Tác động xã hội
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Connect with us */}
            <div className="flex flex-col items-start">
            <h3 className="text-lg uppercase font-medium mb-6 font-inter relative">
                <span
                  className="font-inter"
                  style={{
                    background: 'linear-gradient(90deg, #EFD79D 0%, #AFC8DB 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                    display: 'inline-block',
                    fontWeight: 600,
                    letterSpacing: '0.7px',
                    textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px'
                  }}
                >
                  Kết nối với chúng tôi
                </span>
                <div
                  className="absolute -bottom-2 left-0 h-[2px] rounded"
                  style={{
                    width: 64,
                    maxWidth: "100%",
                    background: "linear-gradient(90deg, #EFD79D 0%, #2E4850 100%)"
                  }}
                ></div>
              </h3>

              <div className="flex space-x-4 mb-8">
                <a href="#" className="text-white hover:text-[#d4a76a] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-[#d4a76a] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-[#d4a76a] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </a>
              </div>

              {/* Newsletter subscription */}
              <div className="w-full">
              <h4 className="text-lg uppercase font-medium mb-6 font-inter relative">
                <span
                  className="font-inter"
                  style={{
                    background: 'linear-gradient(90deg, #EFD79D 0%, #AFC8DB 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    color: 'transparent',
                    display: 'inline-block',
                    fontWeight: 600,
                    letterSpacing: '0.7px',
                    textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px'
                  }}
                >
                  Đăng ký nhận tin
                </span>
                <div
                  className="absolute -bottom-2 left-0 h-[2px] rounded"
                  style={{
                    width: 64,
                    maxWidth: "100%",
                    background: "linear-gradient(90deg, #EFD79D 0%, #2E4850 100%)"
                  }}
                ></div>
              </h4>
                <p className="text-sm text-white/80 mb-4">Nhận thông tin mới nhất từ chúng tôi</p>
                <form className="flex items-stretch">
                  <div className="flex-1 relative text-white">
                    <input
                      type="email"
                      placeholder="Email của bạn"
                      className="w-full bg-[#2F3C4C] text-white/80 placeholder:text-white/50 px-4 py-2.5 rounded-l border border-transparent focus:outline-none focus:ring-0"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0F4C5C] text-white font-medium px-6 py-2.5 rounded-r transition-all duration-300 hover:bg-[#146373]"
                  >
                    Gửi
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright section with darker background */}
      <div className="bg-[#06171B] py-4 border-t border-[#d4a76a]/20">
        <div className="container mx-auto px-4 md:px-8">
          <p className="text-white/70 text-sm text-center">© {new Date().getFullYear()} All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
