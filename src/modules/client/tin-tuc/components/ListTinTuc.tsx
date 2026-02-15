'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { NewsCard as NewsAboutUsCard } from '../../home/components/NewsAboutUs';

interface NewsItem {
  id: number;
  title: string;
  image: string;
  slug: string;
  createdAt: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: 'Tìm hiểu về xu hướng thiết kế nội thất gỗ bền vững năm 2024',
    image: '/image/product/1.png',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '17-04-2024',
  },
  {
    id: 2,
    title: 'Plywood BMY đạt chứng chỉ FSC cho dòng sản phẩm ván ép cao cấp',
    image: '/image/product/2.png',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '15-04-2024',
  },
  {
    id: 3,
    title: 'Các ứng dụng mới của ván ép chống ẩm trong kiến trúc hiện đại',
    image: '/image/product/5.png',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '10-04-2024',
  },
  {
    id: 4,
    title: 'Những lợi ích khi sử dụng ván ép gỗ trong nội thất gia đình',
    image: '/image/product/6.png',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '05-04-2024',
  },
  {
    id: 5,
    title: 'Plywood BMY mở rộng nhà máy sản xuất ván ép chống cháy tại miền Bắc',
    image: '/image/hero-section.jpg',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '01-04-2024',
  },
  {
    id: 6,
    title: 'Xu hướng xuất khẩu ván ép Việt Nam năm 2024',
    image: '/image/product/3.png',
    slug: 'van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai',
    createdAt: '20-03-2024',
  },
];

// Animation variants for subtle, elegant effect
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] } }
};

const NewsCard = ({ news, index }: { news: NewsItem, index: number }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ delay: index * 0.08 }}
      className="group h-full"
    >
      <a href={`/tin-tuc/${news.slug}`} className="block h-full">
        <div
          className="rounded overflow-hidden h-full border border-[#e5e5e5] bg-white transition-shadow duration-300 group-hover:shadow-md"
          style={{
            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'content-box, border-box'
          }}
        >
          <div className="overflow-hidden h-full flex flex-col">
            {/* Image */}
            <div className="relative w-full h-0 pb-[60%] overflow-hidden">
              <Image 
                src={news.image} 
                alt={news.title} 
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            {/* Content */}
            <div className="p-3 flex-grow flex flex-col">
              <h3
                className="text-base md:text-lg font-extrabold mb-1 line-clamp-2 transition-all duration-300 font-inter"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                  display: "inline-block",
                  fontWeight: 700,
                  letterSpacing: "0.7px"
                }}
              >
                {news.title}
              </h3>
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
};

const ListTinTuc = () => {
  return (
    <section className="py-10 md:py-12 bg-gradient-to-br from-[#f8f5f0] to-white">
      <div className="container max-w-7xl mx-auto px-3">
        {/* News grid */}
        <div className="space-y-6">
          {/* Regular news grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.map((news, index) => {
              const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
              return (
                <div ref={ref} key={news.id}>
                  <NewsAboutUsCard news={news} index={index} inView={inView} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ListTinTuc;
