"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useMainCategories,
  useSubCategories,
} from "../hooks/useClientProducts";
import { Category } from "../services/client.product.service";

// Đã bỏ categoryBorderStyle

const CategoryItem = ({
  category,
  level = 0,
}: {
  category: Category;
  level?: number;
}) => {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const { subCategories, loading } = useSubCategories(category.id);
  const safeSubCategories = Array.isArray(subCategories) ? subCategories : [];
  const hasSub = safeSubCategories.length > 0;

  const handleClick = () => {
    if (hasSub) {
      setExpanded((prev) => !prev);
    } else {
      router.push(`/category/${category.slug}`);
    }
  };

  // Chỉ áp dụng margin cho danh mục cha (level === 0)
  const style =
    level === 0
      ? {
          marginLeft: 0,
          marginBottom: "4px",
        }
      : {
          marginLeft: `${level * 10}px`,
          marginBottom: "4px",
        };

  const className =
    "group transition-all duration-200" +
    (level === 0
      ? " hover:shadow-lg hover:border-[#0A6486] rounded-lg"
      : "");

  return (
    <div style={style} className={className}>
      <button
        onClick={handleClick}
        className={`w-full flex justify-between items-center py-2.5 px-4 text-left text-base text-gray-800 hover:text-[#0A6486] transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CA9E21]`}
        style={{
          paddingLeft: `${level * 8 + 16}px`,
          background: "transparent",
        }}
      >
        <span className="flex-1">{category.name}</span>
        {hasSub && (
          <span
            className={`ml-2 flex items-center justify-center rounded-full bg-[#f5f5fa] transition-transform duration-200 ${expanded ? "rotate-90" : ""
              }`}
            style={{
              border: "1px solid #e5e7eb",
              width: 24,
              height: 24,
            }}
          >
            <svg
              className="w-3.5 h-3.5 text-[#0A6486]"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </span>
        )}
      </button>

      {expanded && hasSub && (
        <div className="ml-2 transition-all duration-300 ease-in-out">
          {loading ? (
            <p className="text-xs text-gray-400 pl-2 py-2">Đang tải...</p>
          ) : (
            safeSubCategories.map((sub) => (
              <CategoryItem key={sub.id} category={sub} level={level + 1} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

const Sidebar = () => {
  const { categories, loading, error } = useMainCategories();
  const [mobileOpen, setMobileOpen] = useState(false);
  const safeCategories = Array.isArray(categories) ? categories : [];

  // Đóng sidebar khi click ra ngoài overlay (mobile only)
  const handleOverlayClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Nút mở sidebar (mobile only) */}
      <button
        onClick={() => setMobileOpen(true)}
        aria-label="Mở danh mục sản phẩm"
        className="md:hidden p-2 bg-gradient-to-r from-[#CA9E21] to-[#0A6486] text-white rounded-lg border-none shadow-md inline-flex items-center justify-center text-xl w-full transition-all duration-200 hover:brightness-110"
        style={{
          letterSpacing: "0.01em",
        }}
      >
        <span className="ml-2">Danh mục sản phẩm</span>
      </button>

      {/* Overlay (mobile only) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={handleOverlayClick}
        />
      )}

      {/* Sidebar / Offcanvas */}
      <div
        className={`
          fixed z-50 top-0 left-0 h-full w-72 bg-gradient-to-b from-[#f5f5fa] to-[#eaf3fa] shadow-2xl border-r-0
          transform transition-transform duration-300 ease-in-out will-change-transform
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
           md:translate-x-0 md:shadow-none md:border-0 md:w-full md:h-auto md:sticky md:top-32 flex justify-centers items-end
        `}
        style={{
          borderRadius: "0 18px 18px 0",
        }}
      >
        {/* Danh mục */}
        <div className="h-[90vh] w-full md:h-auto overflow-y-auto p-6 pr-2 scrollbar-thin scrollbar-thumb-[#CA9E21]/40 scrollbar-track-transparent bg-white rounded-lg shadow-lg">
          <h2 className="text-xl mb-6 tracking-wide flex items-center gap-2">
            Danh mục sản phẩm
          </h2>
          {loading && (
            <p className="text-base text-gray-500 py-2">Đang tải danh mục...</p>
          )}
          {error && <p className="text-base text-red-500 py-2">{error}</p>}

          <ul className="space-y-3 p-0">
            {safeCategories.map((cat) => (
              <li
                key={cat.id}
                className="rounded-lg transition-all duration-200"
                style={{ listStyle: "none" }}
              >
                <CategoryItem category={cat} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
