import { Banner } from "@/modules/client/home/models/banner.model";
import { ClientProduct } from "@/common/models/product.model";
import { Product } from "@/modules/client/search/models/product.model";
import { IContactList } from "@/modules/client/common/services/info-website.service";

export const staticBanners: Banner[] = [
  {
    _id: "banner-1",
    imagePath: "/image/product/1.png",
    type: "main",
    isActive: true,
    order: 1,
    link: "/",
    title: "Banner 1",
    description: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: "banner-2",
    imagePath: "/image/product/2.png",
    type: "sub",
    isActive: true,
    order: 2,
    link: "/",
    title: "Banner 2",
    description: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const staticClientProducts: ClientProduct[] = [
  {
    _id: "p-1",
    name: "Sản phẩm mẫu 1",
    slug: "san-pham-mau-1",
    basePrice: 200000,
    currentPrice: 160000,
    discountPrice: 160000,
    thumbnail: "/image/product/1.png",
  },
  {
    _id: "p-2",
    name: "Sản phẩm mẫu 2",
    slug: "san-pham-mau-2",
    basePrice: 300000,
    currentPrice: 270000,
    discountPrice: 270000,
    thumbnail: "/image/product/2.png",
  },
  {
    _id: "p-3",
    name: "Sản phẩm mẫu 3",
    slug: "san-pham-mau-3",
    basePrice: 150000,
    currentPrice: 150000,
    discountPrice: 150000,
    thumbnail: "/image/product/3.png",
  },
];

export const staticProducts: Product[] = staticClientProducts.map((p, idx) => ({
  _id: p._id,
  name: p.name,
  slug: p.slug,
  basePrice: p.basePrice,
  currentPrice: p.currentPrice,
  discountPrice: p.discountPrice,
  thumbnail: p.thumbnail,
  gallery: [p.thumbnail, `/image/product/${((idx + 4) % 7) + 1}.png`],
  isVisible: true,
  status: "active",
  category: {
    main: idx % 2 === 0 ? "Trang trí" : "Nội thất",
    sub: [idx % 2 === 0 ? "Để bàn" : "Phòng khách"],
    tags: [],
  },
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

export const staticInfoWebsite: IContactList = {
  _id: "info-1",
  name: "Website mẫu",
  phone: "0900000000",
  hotline: "0900000000",
  email: "demo@example.com",
  address: "Hà Nội, Việt Nam",
  website: "https://example.com",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const staticProductCategories = [
  {
    _id: "cat-1",
    name: "Trang trí",
    slug: "trang-tri",
    hasChildren: true,
    children: [
      { _id: "cat-1-1", name: "Để bàn", slug: "de-ban" },
      { _id: "cat-1-2", name: "Treo tường", slug: "treo-tuong" },
    ],
  },
  {
    _id: "cat-2",
    name: "Nội thất",
    slug: "noi-that",
    hasChildren: true,
    children: [
      { _id: "cat-2-1", name: "Phòng khách", slug: "phong-khach" },
      { _id: "cat-2-2", name: "Phòng ngủ", slug: "phong-ngu" },
    ],
  },
];

export const staticCategoryPosts = [
  {
    _id: "cp-1",
    name: "Tin tức",
    slug: "tin-tuc",
    level: 0,
    parent: null,
    children: [
      {
        _id: "cp-1-1",
        name: "Chia sẻ",
        slug: "chia-se",
        level: 1,
        parent: "cp-1",
        children: [],
        path: "/tin-tuc/chia-se",
        sortOrder: 1,
        isDeleted: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ],
    path: "/tin-tuc",
    sortOrder: 1,
    isDeleted: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const paginate = <T,>(items: T[], page: number, limit: number) => {
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;
  const safeLimit = Number.isFinite(limit) && limit > 0 ? limit : items.length || 1;
  const start = (safePage - 1) * safeLimit;
  const data = items.slice(start, start + safeLimit);
  const total = items.length;
  const totalPages = Math.ceil(total / safeLimit);
  return { data, total, page: safePage, totalPages };
};
