'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface RelatedNewsItem {
  id: string;
  title: string;
  slug: string;
  image: string;
  views?: number;
}

const relatedNews: RelatedNewsItem[] = [
  {
    id: '1',
    title: 'Xu hướng sử dụng ván ép phủ Melamine trong kiến trúc 2024',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    image: '/image/product/2.png',
    views: 856
  },
  {
    id: '2',
    title: 'Kỹ thuật sản xuất ván dăm hiện đại tại nhà máy Plywood BMY',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    image: '/image/product/3.png',
    views: 742
  },
  {
    id: '3',
    title: 'Sản phẩm ván ép Việt Nam xuất khẩu đạt tiêu chuẩn quốc tế',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    image: '/image/product/7.png',
    views: 623
  },
  {
    id: '4',
    title: 'Phát triển bền vững trong ngành gỗ: Tương lai của ván ép sinh thái',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    image: '/image/product/5.png',
    views: 512
  }
];

const RelatedNewsCard = ({ news, index }: { news: RelatedNewsItem; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/tin-tuc/${news.slug}`} className="block">
        <div className="bg-white rounded overflow-hidden transition-all duration-300 group-hover:shadow-md">
          <div className="flex items-start space-x-3 p-2">
            <div className="relative h-16 w-16 rounded overflow-hidden flex-shrink-0">
              <Image
                src={news.image}
                alt={news.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="64px"
                quality={80}
              />
            </div>

            <div className="flex-1 min-w-0 pt-1">
              <h3 className="text-sm font-medium line-clamp-2 transition-colors"
                style={{
                  background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                  display: "inline-block",
                  textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                  fontWeight: 700,
                  letterSpacing: "0.7px"
                }}>
                {news.title}
              </h3>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const CacBaiLienQuan = () => {
  return (
    <aside className="sticky top-24">
      {/* Related articles */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="mb-4"
      >
        <div
          className="overflow-hidden"
          style={{
            border: "1px solid transparent",
            backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
            backgroundOrigin: "border-box",
            backgroundClip: "padding-box, border-box",
            borderRadius: "0.5rem", // Tương đương rounded-lg
          }}
        >
          <div className="bg-white rounded p-3">
            <h2 className="text-base font-semibold mb-3"
              style={{
                background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                display: "inline-block",
                textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                fontWeight: 700,
                letterSpacing: "0.7px"
              }}>
              Bài viết liên quan
            </h2>
            <div className="space-y-2">
              {relatedNews.map((news, index) => (
                <RelatedNewsCard key={news.id} news={news} index={index} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <div className="border border-[#b08968] rounded overflow-hidden">
          <div className="bg-gradient-to-r from-[#1b4653] to-[#06334c] rounded p-3 text-white">
            <h3 className="text-sm font-semibold mb-2">Đăng ký nhận tin</h3>
            <p className="mb-3 text-[#f9f0e3] text-xs">Cập nhật tin tức mới nhất về ngành gỗ và ván ép</p>

            <div className="space-y-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="w-full px-3 py-1.5 rounded focus:outline-none text-gray-800 text-xs"
              />
              <button className="w-full bg-white text-[#8b5a2b] font-medium px-3 py-1.5 rounded hover:bg-gray-100 transition text-xs">
                Đăng ký ngay
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </aside>
  );
};

export default CacBaiLienQuan;
