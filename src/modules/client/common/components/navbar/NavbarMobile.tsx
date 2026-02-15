"use client"

import Image from "next/image"
import Link from "next/link"
import React, { useRef, useState, useEffect } from "react"
import { Menu, X, ChevronDown, Phone, Facebook, Twitter, Instagram } from "lucide-react"
import { usePathname } from "next/navigation"

const NavbarMobile = () => {
    // Định nghĩa màu sắc sang trọng, đậm và tinh tế
    const darkBg = "#0E3F46" // Nền đậm, sang trọng
    const darkBgLight = "#164b5a" // Nền đậm nhẹ hơn cho hover
    const accentColor = "#164b5a" // Màu nhấn, vàng gỗ
    const textLight = "#ffffff" // Màu chữ trắng sáng
    const textHighlight = "#ffffff" // Màu chữ nhấn

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
    const pathname = usePathname()
    const menuRef = useRef<HTMLDivElement>(null)

    const handleOpenMenu = () => setIsMenuOpen(true)
    const handleCloseMenu = () => setIsMenuOpen(false)
    
    const toggleSubmenu = (menu: string) => {
        setActiveSubmenu(activeSubmenu === menu ? null : menu)
    }
    
    // Function to check if a path is active (current page)
    const isActive = (path: string) => {
      if (path === "/") {
        return pathname === path
      }
      return pathname.startsWith(path)
    }
    
    // Function to check if a specific product path is active
    const isProductActive = (productPath: string) => {
      return pathname === productPath
    }
    
    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 80) {
          setIsScrolled(true)
        } else {
          setIsScrolled(false)
        }
      }
      
      window.addEventListener("scroll", handleScroll)
      return () => {
        window.removeEventListener("scroll", handleScroll)
      }
    }, [])

    // Close menu when clicking outside
    useEffect(() => {
        if (!isMenuOpen) return
        
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false)
            }
        }
        
        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [isMenuOpen])

    return (
        <div className="w-full relative">
            {/* Header with logo and menu button */}
            <div className={`flex justify-between items-center px-4 ${
                isScrolled 
                    ? "fixed top-0 left-0 right-0 z-40 shadow-lg shadow-black/30 border-b border-[#d4a76a]/20 py-0.5" 
                    : "relative z-30 shadow-md shadow-black/20 py-2"
            }`} style={{ backgroundColor: "#0E3F46" }}>
                {/* Logo */}
                <Link href="/" className="relative z-10">
                    <Image 
                        src="/image/logo.png" 
                        alt="logo" 
                        width={isScrolled ? 100 : 120} 
                        height={isScrolled ? 100 : 120} 
                        className="cursor-pointer transition-all duration-300 brightness-110" 
                    />
                </Link>
                
                {/* Menu button */}
                <button
                    aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
                    tabIndex={0}
                    onClick={isMenuOpen ? handleCloseMenu : handleOpenMenu}
                    className="flex items-center justify-center w-12 h-12 rounded bg-[#d4a76a]/20 text-white hover:bg-[#d4a76a]/30 focus:outline-none transition z-50 relative"
                >
                    {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>
            
            {/* Spacer to prevent content jump when header becomes fixed */}
            {isScrolled && <div className="h-[70px]"></div>}

            {/* Menu overlay */}
            <div className={`fixed inset-0 bg-black bg-opacity-60 z-40 transition-opacity duration-300 backdrop-blur-sm ${
                isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`} onClick={handleCloseMenu}>
                <div 
                    ref={menuRef}
                    className={`absolute right-0 top-0 bottom-0 w-72 shadow-xl overflow-y-auto transform transition-transform duration-300 ${
                        isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`} 
                    style={{ backgroundColor: "#0E3F46" }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="sticky top-0 z-10 flex justify-between items-center p-4 border-b border-white/20"
                        style={{ backgroundColor: "#0E3F46" }}>
                        <h2 className="text-xl font-medium text-white">Menu</h2>
                        <button
                            aria-label="Đóng menu"
                            tabIndex={0}
                            onClick={handleCloseMenu}
                            className="p-2 rounded hover:bg-[#5a4835] focus:outline-none text-white"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <nav className="p-4">
                        <ul className="space-y-2">
                            <li>
                                <Link 
                                  href="/" 
                                  className={`block py-3 px-4 rounded transition-all duration-200 ${
                                      isActive("/") 
                                          ? "text-[#ffcc80] font-medium" 
                                          : "text-white hover:text-[#ffcc80]"
                                  }`} 
                                  onClick={handleCloseMenu}
                                >
                                    Trang chủ
                                </Link>
                            </li>
                            <li>
                                <Link 
                                  href="/gioi-thieu" 
                                  className={`block py-3 px-4 rounded transition-all duration-200 ${
                                      isActive("/gioi-thieu") 
                                          ? "text-[#ffcc80] font-medium" 
                                          : "text-white hover:text-[#ffcc80]"
                                  }`} 
                                  onClick={handleCloseMenu}
                                >
                                    Giới thiệu
                                </Link>
                            </li>
                            <li>
                                <div 
                                                                        className={`flex items-center justify-between cursor-pointer py-3 px-4 rounded transition-all duration-200 ${
                                        isActive("/dich-vu") 
                                            ? "text-[#ffcc80] font-medium" 
                                            : "text-white hover:text-[#ffcc80]"
                                    }`}
                                    onClick={() => toggleSubmenu("products")}
                                >
                                    <span>Sản phẩm</span>
                                    <ChevronDown 
                                        className={`w-5 h-5 transition-transform duration-300 ${
                                            activeSubmenu === "products" ? "transform rotate-180" : ""
                                        }`} 
                                    />
                                </div>
                                <ul className={`pl-4 mt-1 space-y-1 overflow-hidden transition-all duration-300 ${
                                    activeSubmenu === "products" ? "max-h-96" : "max-h-0"
                                }`}>
                                    <li>
                                        <Link 
                                          href="/category" 
                                          className={`block py-2.5 px-4 rounded transition-all duration-200 ${
                                              isActive("/category") 
                                                  ? "text-[#ffcc80] font-medium" 
                                                  : "text-white/90 hover:text-[#ffcc80] hover:pl-5"
                                          }`} 
                                          onClick={handleCloseMenu}
                                        >
                                            Danh mục sản phẩm
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                          href="#" 
                                          className={`block py-2.5 px-4 rounded transition-all duration-200 ${
                                              isProductActive("/dich-vu/van-ep-phu-melamine") 
                                                  ? "text-[#ffcc80] font-medium" 
                                                  : "text-white/90 hover:text-[#ffcc80] hover:pl-5"
                                          }`} 
                                          onClick={handleCloseMenu}
                                        >
                                            Ván ép phủ Melamine
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                          href="#" 
                                          className={`block py-2.5 px-4 rounded transition-all duration-200 ${
                                              isProductActive("/dich-vu/van-mdf") 
                                                  ? "text-[#ffcc80] font-medium" 
                                                  : "text-white/90 hover:text-[#ffcc80] hover:pl-5"
                                          }`} 
                                          onClick={handleCloseMenu}
                                        >
                                            Ván MDF
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                          href="#" 
                                          className={`block py-2.5 px-4 rounded transition-all duration-200 ${
                                              isProductActive("/dich-vu/van-ep-phu-veneer") 
                                                  ? "text-[#ffcc80] font-medium" 
                                                  : "text-white/90 hover:text-[#ffcc80] hover:pl-5"
                                          }`} 
                                          onClick={handleCloseMenu}
                                        >
                                            Ván ép phủ Veneer
                                        </Link>
                                    </li>
                                    <li>
                                        <Link 
                                          href="#" 
                                          className={`block py-2.5 px-4 rounded transition-all duration-200 ${
                                              isProductActive("/dich-vu/van-dam") 
                                                  ? "text-[#ffcc80] font-medium" 
                                                  : "text-white/90 hover:text-[#ffcc80] hover:pl-5"
                                          }`} 
                                          onClick={handleCloseMenu}
                                        >
                                            Ván dăm
                                        </Link>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <Link 
                                  href="/tin-tuc" 
                                  className={`block py-3 px-4 rounded transition-all duration-200 ${
                                      isActive("/tin-tuc") 
                                          ? "text-[#ffcc80] font-medium" 
                                          : "text-white hover:text-[#ffcc80]"
                                  }`} 
                                  onClick={handleCloseMenu}
                                >
                                    Tin tức
                                </Link>
                            </li>
                            <li>
                                <Link 
                                  href="/lien-he" 
                                  className={`block py-3 px-4 rounded transition-all duration-200 ${
                                      isActive("/lien-he") 
                                          ? "text-[#ffcc80] font-medium" 
                                          : "text-white hover:text-[#ffcc80]"
                                  }`} 
                                  onClick={handleCloseMenu}
                                >
                                    Liên hệ
                                </Link>
                            </li>
                        </ul>
                    </nav>
                    
                    {/* Contact info in menu */}
                    <div className="p-5 mt-4 border-t border-[#d4a76a]/20"
                        style={{ background: "linear-gradient(to right, #a98960, #8b6b45, #a98960)" }}>
                        <h3 className="font-medium text-[#d4a76a] mb-4">Liên hệ với chúng tôi</h3>
                        <p className="flex items-center text-sm mb-4 text-white/90">
                            <Phone className="mr-3 w-4 h-4 text-[#d4a76a]" />
                            <a href="tel:+0225 3929 929" className="hover:text-[#d4a76a] transition-colors">0225 3929 929</a>
                        </p>
                        <div className="flex space-x-4 mt-3">
                            <a href="https://www.facebook.com/nhamaybmyvietnam/" className="p-2 rounded transition-colors"
                                style={{ background: "linear-gradient(to right, #a98960, #8b6b45)", color: "#ffffff" }}>
                                <Facebook className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NavbarMobile