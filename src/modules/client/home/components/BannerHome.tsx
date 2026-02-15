'use client';

import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { motion, Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const BannerHome = () => {
  // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
  const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
  const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
  const borderGradient = "from-transparent via-[#d2b48c] to-transparent"
  const woodIconColor = "#8b5a2b"

  // Banner images array
  const bannerImages = [
    "/image/product/1.png",
    "/image/product/2.png",
    "/image/product/3.png",
    "/image/product/7.png",
  ];

  // State for current image index
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % bannerImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [bannerImages.length]);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.9,
        ease: "easeOut",
        staggerChildren: 0.15,
      },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 32, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "tween",
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.98, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        type: "tween",
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  // Intersection observer
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.18,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0]"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/subtle-white-feathers.png')] opacity-10"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-[#d2b48c]/10 to-[#8b5a2b]/10 rounded blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-[#d2b48c]/10 to-[#a67c52]/10 rounded blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto max-w-7xl px-4 py-16 md:py-24 relative z-10">
        <motion.div
          className="flex flex-col lg:flex-row items-center justify-between gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Text content */}
          <motion.div
            className="w-full lg:w-1/2 text-center lg:text-left"
            variants={childVariants}
          >
            <motion.h1
              className="mb-8"
              variants={childVariants}
            >
              <span
                className="block mb-2 text-4xl md:text-5xl lg:text-6xl uppercase font-montserrat"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                  display: "inline-block",
                  letterSpacing: "0.7px",
                }}
              >
                PLYWOOD BMY
              </span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-800 font-medium text-left mb-5 mx-auto leading-relaxed"
              variants={childVariants}
            >
              Với hơn 18 năm kinh nghiệm, Plywood BMY tự hào cung cấp các sản phẩm ván ép gỗ chất lượng cao, đáp ứng tiêu chuẩn quốc tế về độ bền và an toàn cho khách hàng trong và ngoài nước.
            </motion.p>

            <motion.div variants={childVariants}>
              <a
                href="/gioi-thieu"
                className="inline-block px-8 py-3 text-[#8b5a2b] font-medium rounded border-[2px] hover:shadow-lg transition-all duration-300"
                style={{
                  borderImage: "linear-gradient(to right, #CA9E21, #0A6486) 1",
                  borderStyle: "solid",
                  borderWidth: "1px",
                  borderRadius: "0.5rem", // Thêm border radius (8px ~ rounded-lg)
                }}
              >
                Tìm hiểu thêm
              </a>
            </motion.div>
          </motion.div>

          {/* Image carousel */}
          <motion.div
            className="w-full lg:w-1/2"
            variants={childVariants}
          >
            <div style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box'
            }} className="rounded">
              <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden bg-white">
                <motion.div
                  key={currentImageIndex}
                  className="absolute inset-0"
                  variants={imageVariants}
                  initial="hidden"
                  animate={inView ? "visible" : "hidden"}
                >
                  <Image
                    src={bannerImages[currentImageIndex]}
                    alt={`Sản phẩm ván ép gỗ ${currentImageIndex + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                </motion.div>
              </div>
            </div>

            {/* Carousel indicators */}
            <div className="flex justify-center mt-4 space-x-2">
              {bannerImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded transition-all duration-300 ${index === currentImageIndex
                      ? 'w-6 bg-gradient-to-r from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]'
                      : 'bg-gray-300'
                    }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom gold accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${borderGradient}`}></div>
    </section>
  );
};

export default BannerHome;