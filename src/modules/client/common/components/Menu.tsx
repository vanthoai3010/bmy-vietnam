"use client";

import { usePathname } from "next/navigation";
import MenuMobile from "./Menu/MenuMobile";
import MenuPC from "./Menu/MenuPc";
import TopBar from "./Menu/TopBar";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { FaShoppingCart, FaUser, FaBlog } from "react-icons/fa";
import InfoBar from "./Menu/InfoBar";

const Menu = () => {
  const pathname = usePathname();
  const { hasPermission, user } = useAuth();

  // Check if we're on a post detail page
  const isPostDetailPage = pathname?.startsWith("/posts/");
  const isProductDetailPage = pathname?.startsWith("/san-pham/");
  const postSlug = isPostDetailPage ? pathname.split("/").pop() : null;
  const productSlug = isProductDetailPage ? pathname.split("/").pop() : null;
  const canEditPost = hasPermission("posts", "update") || user?.role === "admin";
  const canEditProduct = hasPermission("products", "update") || user?.role === "admin";
  const showEditButton = isPostDetailPage && canEditPost && postSlug;
  const showEditProductButton = isProductDetailPage && canEditProduct && productSlug;

  // Height of the edit bar (for offset)
  const editBarHeight = showEditButton ? 44 : 0; // 44px is py-2 px-4 (approx)

  return (
    <>
      <style jsx global>{`
        /* Global styles for both PC and Mobile menus */
        .submenu-product-item {
          border: 1px solid #D7031A;
          padding: 8px 12px;
          text-align: center;
          color: #555;
          font-size: 15px;
          font-weight: 400;
          min-width: 160px;
          display: block;
          text-decoration: none;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .submenu-product-item:hover {
          border-color: #B5021A;
          color: #B5021A;
          background-color: rgba(242, 242, 242, 0.5);
        }

        /* Submenu container styling */
        .submenu-container {
          background-color: white;
          border: 1px solid #D7031A;
          z-index: 50;
        }
      `}</style>
      
      {/* Admin edit bars */}
      {showEditButton && (
        <div className="sticky top-0 z-[100] shadow bg-gradient-to-r from-[#D7031A] to-[#b50215] text-white py-2 px-4">
          <div className="container mx-auto flex justify-end">
            <Link href={`/admin/posts/`} target="_blank" className="text-sm font-semibold hover:text-white/90 transition-colors mr-4">
              Trang admin bài viết
            </Link>
            <Link
              href={`/admin/posts/edit/${postSlug}`}
              target="_blank"
              className="text-sm font-semibold hover:text-white/90 transition-colors"
            >
              Sửa bài viết
            </Link>
          </div>
        </div>
      )}
      {showEditProductButton && (
        <div className="sticky top-0 z-[100] shadow bg-gradient-to-r from-[#D7031A] to-[#b50215] text-white py-2 px-4">
          <div className="container mx-auto flex justify-end">
            <Link href={`/admin/products/`} target="_blank" className="text-sm font-semibold hover:text-white/90 transition-colors mr-4">
              Trang admin sản phẩm
            </Link>
            <Link
              href={`/admin/products/edit/${productSlug}`}
              target="_blank"
              className="text-sm font-semibold hover:text-white/90 transition-colors"
            >
              Sửa sản phẩm
            </Link>
          </div>
        </div>
      )}
      
      {/* Main header with navigation menu */}
      <header 
        className="sticky z-50 shadow-md"
        style={{
          top: showEditButton || showEditProductButton ? 36 : 0,
        }}
      >
        {/* Desktop menu */}
        <div className="hidden md:block">
          <MenuPC />
        </div>
        
        {/* Mobile menu */}
        <div className="md:hidden">
          <MenuMobile />
        </div>
      </header>
    </>
  );
};

export default Menu;
