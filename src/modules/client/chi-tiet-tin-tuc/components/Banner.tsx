'use client';

import React from 'react';
import { color, motion, px } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface BannerProps {
  title?: string;
}

const Banner = ({ title = "Ván ép MDF cao cấp - Giải pháp thiết kế nội thất hiện đại" }: BannerProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div
      ref={ref}
      className="relative w-full h-[200px] md:h-[280px] overflow-hidden"
      style={{
        // Đổi hướng gradient từ trái qua phải
        background: "#0E3F46",
      }}
    >
      {/* Hiệu ứng ánh sáng nhẹ từ trên xuống */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/10 z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
      ></motion.div>

      {/* Nội dung */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
      >
        <motion.h1
          className="text-2xl uppercase tracking-wider md:text-3xl lg:text-2xl xl:text-4xl mb-4 font-semibold text-center max-w-4xl"
          style={{
            // Gradient chữ vẫn giữ từ trái qua phải (90deg)
            background: 'linear-gradient(90deg, rgb(239, 215, 157) 0%, rgb(175, 200, 219) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            display: 'inline-block',
            opacity: 1,
            filter: 'blur(0px)',
            transform: 'none',
          }}
          initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
          transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          {title}
        </motion.h1>
      </motion.div>
    </div>
  );
};

export default Banner;
