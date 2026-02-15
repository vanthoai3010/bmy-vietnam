'use client';

import React from 'react';
import Image from 'next/image';
import { FaCalendarAlt, FaEye, FaFacebook, FaTwitter, FaLinkedin, FaPinterest, FaQuoteLeft, FaHome, FaChevronRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Link from 'next/link';

const ChiTiet = () => {
  return (
    <article className="relative">
      {/* Breadcrumb navigation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 flex items-center text-sm text-gray-600 flex-wrap"
      >
        <Link href="/" className="flex items-center hover:text-[#8b5a2b] transition-colors">
          <FaHome className="mr-1" />
          <span>Trang chủ</span>
        </Link>
        <FaChevronRight className="mx-2 text-xs text-gray-400" />
        <Link href="/tin-tuc" className="hover:text-[#8b5a2b] transition-colors">
          <span>Tin tức</span>
        </Link>
        <FaChevronRight className="mx-2 text-xs text-gray-400" />
        <span className="text-[#8b5a2b] font-medium truncate max-w-[250px]">Ván ép MDF cao cấp</span>
      </motion.div>
      
      {/* Article content with gradient border */}
      <div
        className="relative z-10 p-[2px] rounded-lg overflow-hidden shadow-lg"
        style={{
          border: "1px solid transparent",
          backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
          borderRadius: "0.5rem", // Tương đương rounded-lg
        }}
      >
        <div className="bg-gray-50 rounded p-6">
          {/* Article header */}
          <header className="mb-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              
              <div className="flex flex-wrap items-center text-gray-600 gap-4 mb-4 text-sm font-medium">
                <div className="flex items-center">
                  <FaCalendarAlt className="mr-2 text-[#8b5a2b]" />
                  <span>17-04-2024</span>
                </div>
                <div className="flex items-center">
                  <FaEye className="mr-2 text-[#8b5a2b]" />
                  <span>1,234 lượt xem</span>
                </div>
              </div>
            </motion.div>
            
            {/* Featured image with rounded corners */}
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="relative w-full h-[250px] md:h-[400px] rounded overflow-hidden shadow-lg">
                <Image 
                  src="/image/product/1.png" 
                  alt="Ván ép MDF cao cấp - Giải pháp thiết kế nội thất hiện đại" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                  quality={95}
                  priority
                />
              </div>
            </motion.div>
          </header>
          
          {/* Article content with enhanced typography and spacing */}
          <motion.div 
            className="prose prose-lg max-w-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div
              className="bg-[#f8f5f0] p-5 mb-7 shadow-sm"
              style={{
                border: "1px solid transparent",
                backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
                backgroundOrigin: "border-box",
                backgroundClip: "padding-box, border-box",
                borderRadius: "0.5rem", // Tương đương rounded-lg
              }}
            >
              <p className="font-bold text-lg text-gray-800 mb-0 flex items-start">
                <FaQuoteLeft className="text-[#8b5a2b] mr-3 mt-1 text-xl" />
                Ván ép MDF cao cấp mang đến giải pháp thiết kế nội thất hiện đại với độ bền cao, đa dạng về kiểu dáng và thân thiện với môi trường.
              </p>
            </div>
            
            <p className="mb-6 text-gray-800 leading-relaxed font-medium">
              Ván MDF (Medium Density Fiberboard) là sản phẩm gỗ công nghiệp được sản xuất từ sợi gỗ kết hợp với keo và chất phụ gia, ép dưới áp lực và nhiệt độ cao. Với đặc tính ổn định về kích thước, bề mặt mịn màng và khả năng chống cong vênh, ván MDF đã trở thành vật liệu không thể thiếu trong thiết kế nội thất hiện đại.
            </p>
            
            <p className="mb-6 text-gray-800 leading-relaxed font-medium">
              📍Ván MDF cao cấp của Plywood BMY được sản xuất theo tiêu chuẩn quốc tế, đảm bảo độ bền và an toàn cho người sử dụng. Sản phẩm đạt chứng chỉ E1 về hàm lượng formaldehyde thấp, góp phần bảo vệ sức khỏe và môi trường sống.
            </p>
            
            <p className="mb-6 text-gray-800 leading-relaxed font-medium">
              ⚡Với công nghệ sản xuất hiện đại, ván MDF của chúng tôi có thể được gia công với độ chính xác cao, phù hợp cho việc tạo các chi tiết phức tạp trong nội thất như tủ bếp, kệ sách, tủ quần áo, bàn ghế và các vật dụng trang trí. Khả năng chịu lực tốt cùng với khả năng cách âm, cách nhiệt làm cho sản phẩm này trở thành lựa chọn lý tưởng cho các dự án nội thất cao cấp.
            </p>
            
            <div className="my-8 border-l-4 border-[#8b5a2b] pl-6 py-2 bg-[#fcfaf7] rounded shadow-sm">
              <p className="text-lg italic text-gray-800 font-medium">
                &ldquo;Ván MDF là vật liệu đa năng trong thiết kế nội thất, mang đến sự cân bằng hoàn hảo giữa tính thẩm mỹ, độ bền và khả năng chi trả cho khách hàng.&rdquo;
              </p>
              <p className="text-gray-600 text-sm mt-2 font-medium">
                — Ông Nguyễn Minh Tuấn, Giám đốc Thiết kế Nội thất tại Plywood BMY
              </p>
            </div>
            
            <p className="mb-6 text-gray-800 leading-relaxed font-medium">
              🎯Ván MDF có nhiều loại phủ bề mặt khác nhau như Melamine, Laminate, Veneer tự nhiên, sơn UV... giúp đa dạng hóa thiết kế và phù hợp với nhiều phong cách nội thất từ hiện đại đến cổ điển. Đặc biệt, ván MDF phủ Melamine với đa dạng họa tiết vân gỗ, màu sắc đã trở thành xu hướng được ưa chuộng trong năm 2024.
            </p>
            
            <p className="mb-6 text-gray-800 leading-relaxed font-medium">
              ⭐️Plywood BMY không chỉ cung cấp sản phẩm ván MDF chất lượng cao mà còn đi kèm dịch vụ tư vấn, thiết kế và gia công theo yêu cầu, giúp khách hàng tối ưu hóa việc sử dụng vật liệu, tiết kiệm chi phí và thời gian thực hiện dự án.
            </p>
            
            <p className="text-gray-500 italic text-right text-sm font-medium">
              Nguồn: Plywood BMY
            </p>          
          </motion.div>
        </div>
      </div>
    </article>
  );
};

export default ChiTiet;
