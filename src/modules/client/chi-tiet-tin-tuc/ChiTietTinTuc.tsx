'use client';

import React, { useEffect } from 'react';
import ChiTiet from './components/ChiTiet';
import CacBaiLienQuan from './components/CacBaiLienQuan';
import Banner from './components/Banner';
import { motion } from 'framer-motion';

const ChiTietTinTuc = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  // Example article title - in a real app, this would come from props or context
  const articleTitle = "Cải Thiện Lòng Tin Của Các Nhà Bán Lẻ EU Với Nông Sản Việt";

  return (
    <section className="bg-gradient-to-b from-white to-blue-50/30">
      {/* Banner with article title */}
      <Banner title="Ván ép MDF cao cấp - Giải pháp thiết kế nội thất hiện đại" />
      
      {/* Main content area */}
      <div className="py-8 md:py-8">
        <div className="max-w-[1200px] mx-auto px-4">
          {/* Two column layout - Content and Related Articles */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Article content - Left column */}
            <motion.div 
              className="w-full lg:w-2/3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ChiTiet />
            </motion.div>
            
            {/* Related articles - Right column */}
            <motion.div 
              className="w-full lg:w-1/3 mt-11"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CacBaiLienQuan />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChiTietTinTuc;