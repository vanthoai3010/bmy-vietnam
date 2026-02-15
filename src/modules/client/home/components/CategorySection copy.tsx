"use client";

import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
  addToCart as addToCartUtil,
  type CartItem,
} from "../../../../../utils/cartUtils";
import { ProductService } from "../services/product.service";
import ProductCardShopeeStyle from "../../common/components/ProductCard";

// Interface cho sản phẩm đã được xử lý để hiển thị
interface DisplayProduct {
  id: string;
  name: string;
  originalPrice?: number;
  salePrice?: number;
  discountPercent: number;
  image: string;
  slug: string;
  rating?: number;
  sku?: string;
  hasVariants?: boolean;
}

// Interface cho danh mục với sản phẩm
interface CategoryWithProducts {
  id: string;
  title: string;
  bannerImage: string;
  slug: string;
  products: DisplayProduct[];
}

interface ProductData {
  _id?: string;
  id?: string;
  name: string;
  currentPrice?: number;
  discountPrice?: number;
  basePrice?: number;
  thumbnail?: string;
  slug: string;
  rating?: number;
  sku?: string;
  hasVariants?: boolean;
  variants?: {
    variantCurrentPrice?: number;
    variantDiscountPrice?: number;
  }[];
}

// Các slug được quy định để hiển thị (dạng slug)
const allowedCategorySlugs = [
  "camera",
  "dong-ho",
  "dien-thoai",
  "laptop",
  "pc",
];

// Banner images tương ứng (theo thứ tự trong allowedCategorySlugs)
const images = [
  "/image/1.jpg", // Decor cao cấp
  "/image/2.png", // Đồ phong thủy
  "/image/3.png", // Đèn trang trí
  "/image/4png", // Đồ gốm
  "/image/5.png", // Mô hình xe Vintage
];

const CategorySection: React.FC = () => {
  const [categories, setCategories] = useState<CategoryWithProducts[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [productLimit, setProductLimit] = useState(4);

  const calculateDiscount = (
    currentPrice?: number,
    discountPrice?: number
  ): number => {
    if (!currentPrice || !discountPrice || currentPrice <= discountPrice)
      return 0;
    return Math.round(((currentPrice - discountPrice) / currentPrice) * 100);
  };

  // Xử lý thêm vào giỏ hàng
  const handleAddToCart = (product: DisplayProduct) => {
    if (!(product.salePrice && product.salePrice > 0)) return;

    const item: CartItem = {
      _id: product.id || "",
      name: product.name,
      slug: product.slug,
      currentPrice: product.originalPrice,
      discountPrice: product.hasVariants
        ? undefined
        : product.salePrice !== product.originalPrice
        ? product.salePrice
        : undefined,
      price: product.salePrice || product.originalPrice || 0,
      quantity: 1,
      image: product.image,
      sku: product.sku || "",
    };

    addToCartUtil(item);
    window.dispatchEvent(new Event("cartUpdated"));

    toast.success(
      <div className="flex items-center">
        <div className="mr-3 text-xl">🛒</div>
        <div className="flex flex-col">
          <span className="font-semibold text-green-800">Đã thêm vào giỏ hàng</span>
          <span className="text-xs mt-1 text-gray-600">1 x {product.name}</span>
        </div>
      </div>,
      {
        duration: 2000,
        style: { 
          maxWidth: "95vw", 
          padding: "12px 16px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        },
      }
    );
  };

  // Cập nhật số lượng sản phẩm theo màn hình
  useEffect(() => {
    const getProductLimit = () => {
      if (window.innerWidth >= 1280) return 8; // XL screens
      if (window.innerWidth >= 1024) return 6; // Large screens
      if (window.innerWidth >= 768) return 4; // Medium screens
      return 2; // Small screens
    };

    setProductLimit(getProductLimit());

    const handleResize = () => setProductLimit(getProductLimit());
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Lấy danh sách sản phẩm theo danh mục
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Gọi API lấy danh mục từ backend
        const allCategories = await ProductService.getAllCategories();
        // Define a type for category
        interface Category {
          _id: string;
          name: string;
          slug: string;
        }
        // Lọc ra các danh mục có slug nằm trong allowedCategorySlugs
        const selectedCategories = allCategories
          .filter((category: Category) =>
            allowedCategorySlugs.includes(category.slug)
          )
          .sort(
            (a: Category, b: Category) =>
              allowedCategorySlugs.indexOf(a.slug) -
              allowedCategorySlugs.indexOf(b.slug)
          );

        // Chọn ngẫu nhiên 1 category
        const randomIndex = Math.floor(Math.random() * selectedCategories.length);
        const randomCategory = selectedCategories[randomIndex];

        let categoriesWithProducts: CategoryWithProducts[] = [];
        if (randomCategory) {
          const productsData = await ProductService.getByCategory(
            randomCategory.name,
            1,
            8
          );
          categoriesWithProducts = [
            {
              id: randomCategory._id,
              title: randomCategory.name,
              bannerImage: images[randomIndex % images.length],
              slug: randomCategory.slug,
              products: productsData.data.map((product: ProductData) => {
                // Tìm giá thấp nhất trong các variants
                const getLowestVariantPrices = () => {
                  if (!product.variants || product.variants.length === 0)
                    return {
                      lowest: product.basePrice || 0,
                      lowestDiscount: undefined,
                    };

                  let lowest = Infinity;
                  let lowestDiscount = Infinity;

                  product.variants.forEach((variant) => {
                    // Cập nhật giá gốc thấp nhất
                    if (
                      variant.variantCurrentPrice !== undefined &&
                      variant.variantCurrentPrice < lowest
                    ) {
                      lowest = variant.variantCurrentPrice;
                    }
                    // Cập nhật giá khuyến mãi thấp nhất
                    if (
                      variant.variantDiscountPrice !== undefined &&
                      variant.variantDiscountPrice < lowestDiscount
                    ) {
                      lowestDiscount = variant.variantDiscountPrice;
                    }
                  });

                  return {
                    lowest:
                      lowest === Infinity ? product.basePrice || 0 : lowest,
                    lowestDiscount:
                      lowestDiscount === Infinity
                        ? undefined
                        : lowestDiscount,
                  };
                };

                // Xác định giá hiển thị dựa trên việc có variant hay không
                const { lowest, lowestDiscount } = product.hasVariants
                  ? getLowestVariantPrices() // Có variant -> lấy giá thấp nhất từ variants
                  : {
                      lowest:
                        product.currentPrice || product.basePrice || 0,
                      lowestDiscount: product.discountPrice,
                    }; // Không có variant -> giữ nguyên logic cũ

                const displayPrice = lowest;
                const displayDiscountPrice = lowestDiscount;

                return {
                  id: product._id || product.id || "",
                  name: product.name,
                  originalPrice: displayPrice,
                  salePrice: displayDiscountPrice || displayPrice,
                  discountPercent: calculateDiscount(
                    displayPrice,
                    displayDiscountPrice
                  ),
                  image: product.thumbnail
                    ? product.thumbnail
                    : "./image/Logo_Decor-More1.png",
                  slug: product.slug,
                  rating: product.rating || 0,
                  sku: product.sku || "",
                  hasVariants: product.hasVariants,
                };
              }),
            },
          ];
        }

        setCategories(categoriesWithProducts);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {[...Array(1)].map((_, categoryIndex) => (
            <div key={categoryIndex} className="animate-pulse bg-white rounded shadow-xl p-8">
              {/* Header skeleton */}
              <div className="flex items-center justify-between mb-8">
                <div className="bg-gray-300 h-8 w-48 rounded"></div>
                <div className="bg-gray-300 h-10 w-32 rounded"></div>
              </div>
              
              {/* Banner skeleton */}
              <div className="bg-gray-300 h-64 w-full rounded mb-8"></div>
              
              {/* Products grid skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(4)].map((_, productIndex) => (
                  <div key={productIndex} className="bg-gray-100 rounded p-4">
                    <div className="bg-gray-300 h-48 w-full rounded-xl mb-4"></div>
                    <div className="space-y-3">
                      <div className="bg-gray-300 h-5 w-full rounded"></div>
                      <div className="bg-gray-300 h-4 w-2/3 rounded"></div>
                      <div className="bg-gray-300 h-6 w-1/2 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {categories.map((category) => (
          <section
            key={category.id}
            className="bg-white rounded shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
            tabIndex={0}
            aria-label={`Danh mục ${category.title}`}
          >
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-12 bg-gradient-to-b from-blue-500 to-indigo-600 rounded"></div>
                  <h2 
                    className="text-3xl uppercase tracking-wide"
                    style={{
                      fontFamily: 'Merriweather, serif',
                      background: 'linear-gradient(90deg, rgb(189, 177, 45) 0%, rgb(211, 197, 45) 40%, rgb(10, 100, 134) 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      color: 'transparent',
                      display: 'inline-block',
                      textShadow: 'rgba(125, 75, 40, 0.2) 0px 0px 2px',
                      fontWeight: 500,
                      letterSpacing: '0.7px',
                      opacity: 1,
                      transform: 'none'
                    }}
                  >
                    {category.title}
                  </h2>
                </div>
                
                <button
                  className="group px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 flex items-center space-x-2"
                  onClick={() => (window.location.href = `/category/${category.slug}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      window.location.href = `/category/${category.slug}`;
                    }
                  }}
                  type="button"
                  aria-label={`Xem tất cả sản phẩm trong ${category.title}`}
                >
                  <span>Xem tất cả</span>
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Banner Section */}
            <div className="px-8 pt-6">
              <div className="relative group overflow-hidden rounded">
                <img
                  src={category.bannerImage || "/placeholder.svg"}
                  alt={`Banner ${category.title}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>

            {/* Products Grid Section */}
            <div className="p-8">
              {category.products && category.products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {category.products
                    .slice(0, productLimit)
                    .map((product, index) => (
                      <div
                        key={`${category.id}-${product.id || index}`}
                        className="group relative rounded-2xl p-4 hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300"
                        // Removed border gradient
                        tabIndex={0}
                        aria-label={`Sản phẩm ${product.name}`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50/30 to-blue-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div
                          className="relative z-10 rounded"
                          style={{
                            border: '1px solid transparent',
                            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'content-box, border-box'
                          }}
                        >
                          <ProductCardShopeeStyle
                            slug={product.slug}
                            name={product.name}
                            imageUrl={product.image}
                            currentPrice={product.originalPrice}
                            discountPrice={product.salePrice}
                            onAddToCart={() => handleAddToCart(product)}
                          />
                        </div>
                      </div>
                    ))
                }
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">Chưa có sản phẩm</h3>
                  <p className="text-gray-500">Danh mục này hiện tại chưa có sản phẩm nào</p>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;