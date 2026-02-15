"use client";

import type React from "react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FaChevronRight } from "react-icons/fa";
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
  "do-so-sinh",
  "quan-ao-be-trai", 
  "quan-ao-be-gai",
  "giay-dep",
  "do-choi",
];

const CategorySection: React.FC = () => {
  const [categories, setCategories] = useState<CategoryWithProducts[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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
        <div className="mr-2 text-xl">🛒</div>
        <div className="flex flex-col">
          <span className="font-medium">Đã thêm vào giỏ hàng</span>
          <span className="text-xs mt-1 text-gray-600">1 x {product.name}</span>
        </div>
      </div>,
      {
        duration: 1500,
        style: { maxWidth: "95vw", padding: "10px 15px" },
      }
    );
  };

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

        // Gọi API lấy sản phẩm cho từng danh mục
        const categoriesWithProducts: CategoryWithProducts[] =
          await Promise.all(
            selectedCategories.map(
              async (category: Category) => {
                const productsData = await ProductService.getByCategory(
                  category.name,
                  1,
                  5 // Giới hạn chỉ lấy 5 sản phẩm cho mỗi danh mục
                );

                return {
                  id: category._id,
                  title: category.name,
                  slug: category.slug,
                  products: productsData.data.slice(0, 5).map((product: ProductData) => { // Đảm bảo chỉ lấy 5 sản phẩm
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
                };
              }
            )
          );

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
      <div className="mx-auto">
        <div className="grid grid-cols-1 gap-8">
          {[...Array(4)].map((_, categoryIndex) => (
            <div key={categoryIndex} className="bg-white p-4 shadow-md animate-pulse">
              <div className="flex items-center justify-between mb-6">
                <div className="bg-gray-200 h-8 w-64"></div>
                <div className="bg-gray-200 h-8 w-24"></div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[...Array(5)].map((_, productIndex) => (
                  <div
                    key={productIndex}
                    className="bg-gray-50 p-2 h-64"
                  >
                    <div className="bg-gray-200 h-36 w-full mb-3"></div>
                    <div className="bg-gray-200 h-4 w-3/4 mb-2"></div>
                    <div className="bg-gray-200 h-4 w-1/3"></div>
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
    <div>
      <div className="grid grid-cols-1 gap-8">
        {categories.map((category) => (
          <section
            key={category.id}
            className="bg-white shadow-md"
            aria-label={`Danh mục ${category.title}`}
          >
            {/* Category header */}
            <div className="bg-[#4A6FA5] text-white p-4 flex items-center justify-between">
              <h2 className="text-xl font-bold uppercase tracking-wider">
                {category.title}
              </h2>
              <button
                className="flex items-center gap-1 px-4 py-2 bg-white text-[#4A6FA5] text-sm font-medium"
                onClick={() => window.location.href = `/category/${category.slug}`}
                type="button"
                aria-label={`Xem tất cả sản phẩm trong danh mục ${category.title}`}
              >
                <span>Xem tất cả</span>
                <FaChevronRight className="text-xs" />
              </button>
            </div>

            {/* Products */}
            <div className="p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {category.products && category.products.length > 0 ? (
                  category.products.slice(0, 5).map((product, index) => ( // Đảm bảo chỉ hiển thị 5 sản phẩm
                    <div
                      key={`${category.id}-${product.id || index}`}
                      className="border border-gray-200 transition-all duration-300 hover:border-[#4A6FA5] hover:shadow-md"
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
                  ))
                ) : (
                  <div className="col-span-full text-center py-6 text-gray-500">
                    Không có sản phẩm trong danh mục này
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
