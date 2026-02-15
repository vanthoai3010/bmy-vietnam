"use client"

import Image from "next/image"
import Link from "next/link"
import React, { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { IoCartOutline } from "react-icons/io5"

const NavbarDesktop = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  // Color palette - refined for sophistication
  const accentColor = "#164b5a" // Gold for active/hover
  const accentHover = "#164b5a" // Same gold on hover
  const textLight = "#fffdfa" // Slightly off-white for menu text

  // Font size for main menu
  const mainMenuFontSize = "18px" // larger, uppercase

  // Update isActive for real routes
  const isActive = (path: string) => {
    if (path === "/") {
      return pathname === path
    }
    return pathname.startsWith(path)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Custom styles for subtle, elegant hover
  // ĐÃ BỎ hiệu ứng khi ấn vào menu: loại bỏ focus, focus-visible, ring, shadow khi active
  const menuItemBase =
    "block py-3 px-2 transition-all duration-300 relative rounded-md font-montserrat uppercase"
  const menuItemHover =
    "hover:text-[#ffcc80] hover:brightness-110"
  const menuItemActive = "text-[#ffcc80]"

  return (
    <div className="w-full">
      {/* Header fixed */}
      <div
        className={`w-full fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-1 ${isScrolled
          ? "shadow-md shadow-black/20"
          : ""
          } border-b border-white/20`}
        style={{
          backgroundColor: "#0E3F46"
        }}
      >
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="transition-all duration-300 block">
                <Image
                  src="/image/logo.png"
                  alt="logo"
                  width={260}
                  height={72}
                  className="cursor-pointer object-contain brightness-110 hover:brightness-125 transition-all"
                  style={{ maxWidth: "260px", maxHeight: "72px" }}
                />
              </Link>
            </div>

            {/* Navigation */}
            <div className="flex-grow flex justify-center">
              <nav className="hidden lg:block">
                <ul
                  className="flex items-center justify-center space-x-10 tracking-wide"
                  style={{
                    fontSize: mainMenuFontSize,
                    fontFamily: "inherit",
                    letterSpacing: "0.01em"
                  }}
                >
                  {[
                    { href: "/", label: "Trang chủ" },
                    { href: "/gioi-thieu", label: "Giới thiệu" },
                    { href: "/category", label: "Danh mục sản phẩm" },
                    { href: "/tin-tuc", label: "Tin tức" },
                    { href: "/lien-he", label: "Liên hệ" },
                  ].map((item) => (
                    <li key={item.label} className="text-center">
                      <Link
                        href={item.href}
                        className={[
                          menuItemBase,
                          menuItemHover,
                          isActive(item.href) ? menuItemActive : "text-white"
                        ].join(" ")}
                        style={{
                          fontWeight: 400,
                          fontSize: mainMenuFontSize,
                          fontFamily: "inherit",
                          letterSpacing: "0.01em",
                        }}
                      >
                        {item.label.toUpperCase()}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Cart Button */}
            <div className="flex-shrink-0 ml-6 hidden lg:flex items-center">
              <Link
                href="/cart"
                className="relative flex items-center p-2.5 rounded-md transition-all duration-200 hover:bg-[rgba(255,255,255,0.13)] group"
                aria-label="Giỏ hàng"
              >
                <IoCartOutline className="text-2xl text-white group-hover:text-white transition-colors duration-200" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content jump */}
      <div className="h-[50px]"></div>
    </div>
  )
}

export default NavbarDesktop