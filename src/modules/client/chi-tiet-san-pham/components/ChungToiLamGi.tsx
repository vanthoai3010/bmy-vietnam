'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

interface ContentItem {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  mainPoint: string;
  imageUrl: string;
}

const contentItems: ContentItem[] = [
  {
    id: 1,
    title: "GỖ VÁN ÉP CAO CẤP",
    subtitle: "Chúng tôi làm gì",
    description: "Chuyên sản xuất và cung cấp các loại gỗ ván ép chất lượng cao, đáp ứng tiêu chuẩn xuất khẩu và nhu cầu đa dạng của thị trường trong nước và quốc tế.",
    mainPoint: "Tư vấn lựa chọn loại ván ép phù hợp, đảm bảo chất lượng, độ bền và tính thẩm mỹ cho các công trình xây dựng, nội thất, đóng gói và nhiều lĩnh vực khác.",
    imageUrl: "/img/product/1.png"
  },
  {
    id: 2,
    title: "TƯ VẤN GIẢI PHÁP VÁN ÉP",
    subtitle: "Giải pháp tối ưu",
    description: "Cung cấp giải pháp tối ưu về vật liệu ván ép cho các dự án xây dựng, nội thất, ngoại thất, giúp tiết kiệm chi phí và nâng cao hiệu quả sử dụng.",
    mainPoint: "Đội ngũ chuyên gia tư vấn tận tâm, hỗ trợ khách hàng từ khâu lựa chọn sản phẩm đến thi công và bảo trì.",
    imageUrl: "/img/product/2.png"  
  },
  {
    id: 3,
    title: "SẢN XUẤT THEO YÊU CẦU",
    subtitle: "Linh hoạt & Đa dạng",
    description: "Nhận sản xuất ván ép theo kích thước, độ dày, loại gỗ và tiêu chuẩn kỹ thuật riêng biệt theo yêu cầu của từng khách hàng.",
    mainPoint: "Đáp ứng mọi đơn hàng từ nhỏ đến lớn, đảm bảo tiến độ và chất lượng đồng nhất.",
    imageUrl: "/img/product/3.png"
  },
  {
    id: 4,
    title: "KIỂM ĐỊNH CHẤT LƯỢNG",
    subtitle: "Đảm bảo tiêu chuẩn",
    description: "Áp dụng quy trình kiểm định nghiêm ngặt, đảm bảo sản phẩm đạt các chứng nhận chất lượng quốc tế như CARB, FSC, ISO.",
    mainPoint: "Cam kết cung cấp ván ép an toàn, thân thiện môi trường và đạt các tiêu chuẩn xuất khẩu.",
    imageUrl: "/img/product/2.png"
  },
  {
    id: 5,
    title: "HỖ TRỢ VẬN CHUYỂN",
    subtitle: "Giao hàng toàn quốc",
    description: "Dịch vụ vận chuyển linh hoạt, giao hàng tận nơi trên toàn quốc với chi phí hợp lý và thời gian nhanh chóng.",
    mainPoint: "Đảm bảo sản phẩm đến tay khách hàng nguyên vẹn, đúng tiến độ.",
    imageUrl: "/img/product/5.png"  
  },
  {
    id: 6,
    title: "HỢP TÁC XUẤT KHẨU",
    subtitle: "Vươn ra thế giới",
    description: "Hợp tác với các đối tác quốc tế, xuất khẩu ván ép sang nhiều thị trường lớn như Mỹ, EU, Nhật Bản, Hàn Quốc.",
    mainPoint: "Tư vấn thủ tục xuất khẩu, hỗ trợ chứng từ và đảm bảo chất lượng theo yêu cầu từng thị trường.",
    imageUrl: "/img/product/6.png"
  },
  {
    id: 7,
    title: "DỊCH VỤ SAU BÁN HÀNG",
    subtitle: "Đồng hành cùng khách hàng",
    description: "Chính sách bảo hành, đổi trả linh hoạt và hỗ trợ kỹ thuật tận tình sau khi giao hàng.",
    mainPoint: "Luôn lắng nghe và giải quyết mọi thắc mắc, đảm bảo sự hài lòng tối đa cho khách hàng.",
    imageUrl: "/img/product/7.png"
  }
];

const ChungToiLamGi = () => {
  const [activeContent, setActiveContent] = useState<ContentItem>(contentItems[0]);

  // Function to go to previous content
  const goToPrevious = () => {
    const currentIndex = contentItems.findIndex(item => item.id === activeContent.id);
    const newIndex = currentIndex <= 0 ? contentItems.length - 1 : currentIndex - 1;
    setActiveContent(contentItems[newIndex]);
  };

  // Function to go to next content
  const goToNext = () => {
    const currentIndex = contentItems.findIndex(item => item.id === activeContent.id);
    const newIndex = currentIndex >= contentItems.length - 1 ? 0 : currentIndex + 1;
    setActiveContent(contentItems[newIndex]);
  };

  return (
    <section className="bg-gradient-to-br from-[#f8f5f0] to-[#f0e9e0] py-16 sm:py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main content container with border */}
        <div className="p-[1px] rounded" style={{
          background: 'linear-gradient(to right, #CA9E21, #0A6486)',
        }}>
          <div className="bg-white rounded overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left side - Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`image-${activeContent.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full md:w-1/2 relative"
                >
                  <div className="relative aspect-[4/3] md:h-full">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#b98c65]/20 to-transparent z-10"></div>
                    <Image
                      src={activeContent.imageUrl}
                      alt={activeContent.title}
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Right side - Text content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeContent.id}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-center"
                >
                  <div className="border-l-2 pl-4 mb-4" style={{ borderColor: '#c9b18c' }}>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2"
                      style={{
                        background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                        color: "transparent",
                        display: "inline-block"
                      }}>
                      {activeContent.subtitle}
                    </h3>
                    <p className="text-[#8b5a2b] text-base">
                      {activeContent.title}
                    </p>
                  </div>

                  <div className="bg-[#f8f5f0] p-5 rounded border mb-6" style={{ borderColor: '#c9b18c' }}>
                    <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                      {activeContent.mainPoint}
                    </p>
                  </div>

                  {/* Navigation buttons - Elegant design */}
                  <div className="flex justify-between items-center mt-auto">
                    <button 
                      onClick={goToPrevious}
                      className="group flex items-center text-base font-medium text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <span className="w-8 h-8 mr-2 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all">
                        <FiArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
                      </span>
                      Trước
                    </button>
                    
                    <div className="flex space-x-1.5">
                      {contentItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setActiveContent(item)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            activeContent.id === item.id
                              ? 'bg-blue-600 w-4'
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                          aria-label={`Go to item ${item.id}`}
                        />
                      ))}
                    </div>
                    
                    <button 
                      onClick={goToNext}
                      className="group flex items-center text-base font-medium text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      Tiếp
                      <span className="w-8 h-8 ml-2 flex items-center justify-center rounded-full border border-gray-200 group-hover:border-blue-200 group-hover:bg-blue-50 transition-all">
                        <FiArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChungToiLamGi;