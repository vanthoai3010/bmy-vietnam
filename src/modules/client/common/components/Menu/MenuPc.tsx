"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FaUserCircle, FaShoppingCart, FaSearch } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import SearchComponent from "./SearchComponent";
import { listenCartChange } from "../../../../../../utils/cartUtils";
import InfoBar from "./InfoBar";
import { useInfoWebsite } from "@/modules/client/common/hooks/useInfoWebsite";
import Image from "next/image";

interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  variant?: string;
  slug?: string;
  currentPrice?: number;
  discountPrice?: number;
  sku?: string;
  cartItemId?: string;
}

const MenuPC = () => {
  const { contact } = useInfoWebsite();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [showInfoBar, setShowInfoBar] = useState(true);
  const lastScrollY = useRef(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Format VND
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    })
      .format(price)
      .replace("₫", "đ");

  // Tính tổng tiền
  const getCartTotal = () =>
    cartItems.reduce((sum, item) => {
      const price = item.discountPrice ?? item.currentPrice ?? 0;
      return sum + price * item.quantity;
    }, 0);

  // Xóa sản phẩm
  const handleRemoveItem = (id: string, variant?: string) => {
    const updated = cartItems.filter(
      (item) => !(item._id === id && item.variant === variant)
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCartItems(updated);
  };

  // Lắng nghe thay đổi localStorage cho giỏ hàng
  useEffect(() => {
    const handleStorage = () => {
      const stored = localStorage.getItem("cart");
      if (stored) setCartItems(JSON.parse(stored));
      else setCartItems([]);
    };

    handleStorage();
    const unsubscribe = listenCartChange(handleStorage);
    return () => unsubscribe();
  }, []);

  // Đóng popup khi click ngoài
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(e.target as Node)) {
        setIsCartOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        // Scrolling down & scrolled past threshold
        setShowInfoBar(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up
        setShowInfoBar(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="relative">
        {/* Sticky wrapper */}
        <div className={`w-full bg-white transition-all duration-300 ${
          isScrolled 
            ? 'fixed top-0 left-0 right-0 z-50 shadow-md translate-y-0' 
            : 'relative'
        }`}>
          {/* Info Bar */}
          <div className={`transition-all duration-300 ${
            isScrolled ? '-translate-y-full h-0 opacity-0' : 'translate-y-0 opacity-100'
          }`}>
            <InfoBar />
          </div>

          {/* Main Menu */}
          <div className="bg-white border-b">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between gap-8">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-gray-800 no-underline">
                  Swanky Hurt
                </Link>

                {/* Search */}
                <SearchComponent />

                {/* Right Icons */}
                <div className="flex items-center gap-6">
                  {/* Login */}
                  {isAuthenticated ? (
                    <div className="relative">
                      <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2 hover:text-gray-600"
                      >
                        <FaUserCircle className="text-2xl" />
                        <span>Log in</span>
                      </button>
                      
                      {isOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-50 border">
                          <div className="py-2 px-4 border-b text-sm font-medium">
                            {user?.email}
                          </div>
                          <Link
                            href="/profile"
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-50 no-underline"
                          >
                            Profile
                          </Link>
                          <button
                            onClick={logout}
                            className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50"
                          >
                            Logout
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href="/login"
                      className="flex items-center gap-2 text-gray-800 hover:text-gray-600 no-underline"
                    >
                      <FaUserCircle className="text-2xl" />
                      <span>Log in</span>
                    </Link>
                  )}

                  {/* Favorite */}
                  <Link href="/favorite" className="flex items-center gap-2 text-gray-800 hover:text-gray-600 no-underline">
                    <span>Favorite</span>
                  </Link>

                  {/* Cart */}
                  <div ref={cartRef} className="relative">
                    <button
                      onClick={() => setIsCartOpen(!isCartOpen)}
                      className="flex items-center gap-2 text-gray-800 hover:text-gray-600"
                    >
                      <FaShoppingCart className="text-2xl" />
                      <div className="flex items-center gap-1">
                        <span>Cart</span>
                        {cartItems.length > 0 && (
                          <span className="bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                            {cartItems.length}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Cart Dropdown */}
                    {isCartOpen && (
                      <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl z-50 border">
                        {cartItems.length > 0 ? (
                          <>
                            <div className="max-h-60 overflow-y-auto p-3">
                              {cartItems.map((item) => (
                                <div
                                  key={item.cartItemId || `${item._id}-${item.variant || ''}`}
                                  className="flex items-center gap-3 py-2 border-b"
                                >
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={48}
                                    height={48}
                                    className="rounded border"
                                  />
                                  <div className="flex-1 min-w-0">
                                    <h5 className="text-sm font-medium truncate">{item.name}</h5>
                                    <div className="text-sm text-gray-500">
                                      {item.quantity} × {formatPrice(item.discountPrice ?? item.currentPrice ?? item.price)}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => handleRemoveItem(item._id, item.variant)}
                                    className="text-gray-400 hover:text-red-600"
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                            </div>
                            <div className="p-3 border-t">
                              <div className="flex justify-between mb-4">
                                <span>Total:</span>
                                <span className="font-medium">{formatPrice(getCartTotal())}</span>
                              </div>
                              <Link
                                href="/cart"
                                className="block w-full py-2 px-4 bg-purple-600 text-white text-center rounded-lg hover:bg-purple-700 mb-2 no-underline"
                              >
                                View Cart
                              </Link>
                              <Link
                                href={isAuthenticated ? "/checkout" : "/login"}
                                className="block w-full py-2 px-4 bg-gray-800 text-white text-center rounded-lg hover:bg-gray-900 no-underline"
                              >
                                Checkout
                              </Link>
                            </div>
                          </>
                        ) : (
                          <div className="p-4 text-center text-gray-500">Your cart is empty</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sub Menu */}
          <div className="bg-gray-100">
            <div className="container mx-auto px-4">
              <div className="flex items-center gap-8">
                <Link href="/store" className="py-3 text-gray-600 hover:text-gray-900 no-underline">Store</Link>
                <Link href="/about" className="py-3 text-gray-600 hover:text-gray-900 no-underline">About</Link>
                <Link href="/help" className="py-3 text-gray-600 hover:text-gray-900 no-underline">Help Center</Link>
                <Link href="/shipping" className="py-3 text-gray-600 hover:text-gray-900 no-underline">Shipping & Returns</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      {isScrolled && <div />}
    </>
  );
};

export default MenuPC;
