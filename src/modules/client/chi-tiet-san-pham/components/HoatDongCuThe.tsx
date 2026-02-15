'use client';

import React from 'react';
import Image from 'next/image';
import { FiCheck } from 'react-icons/fi';

interface HoatDongCuTheProps {
  activities?: Array<string>;
}

const HoatDongCuThe = ({
  activities = [
    "Rà soát và xây dựng tầm nhìn, sứ mệnh, giá trị cốt lõi, triết lý kinh doanh, hoạch định chiến lược kinh doanh",
    "Chuyển đổi mô hình kinh doanh sang mô hình kinh doanh chuỗi giá trị",
    "Lồng ghép mô hình kinh doanh tác động xã hội vào mô hình kinh doanh chuỗi giá trị",
    "Đồng hành, tư vấn để các doanh nghiệp có các báo cáo đo lường tạo tác động xã hội",
    "Kết nối doanh nghiệp tham gia hội thảo quản trị kinh doanh, hoạch định chiến lược và xây dựng văn hoá tổ chức",
    "Kết nối doanh nghiệp tham dự các sự kiện kết nối đầu tư",
    "Hỗ trợ giúp chữa lành và chuyển hoá cho chủ doanh nghiệp"
  ]
}: HoatDongCuTheProps) => {
  return (
    <section className="bg-gradient-to-br from-[#f8f5f0] to-[#f0e9e0] py-16 sm:py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl uppercase tracking-wider font-semibold mb-2 leading-[1.5] overflow-visible pt-1">
            <span
              style={{
                background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                display: "inline-block",
              }}
            >
              HOẠT ĐỘNG CỤ THỂ
            </span>
          </h2>
          <div className="h-[1.5px] w-36 bg-gradient-to-r from-[#d2b48c] via-[#b08968] to-[#8b5a2b] rounded-full opacity-60 mx-auto mt-3"></div>
        </div>

        {/* Main content container with border */}
        <div className="p-[1px] rounded" style={{
          background: 'linear-gradient(to right, #CA9E21, #0A6486)',
        }}>
          <div className="bg-white rounded overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left side - Image */}
              <div className="w-full md:w-2/5 relative">
                <div className="relative aspect-square md:aspect-auto md:h-full">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#b98c65]/20 to-transparent z-10"></div>
                  <Image
                    src="/img/product/2.png"
                    alt="Hoạt động cụ thể ngành gỗ ván ép"
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Right side - Activities list */}
              <div className="w-full md:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
                <div className="space-y-2.5 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {[
                    "Sản xuất và cung cấp ván ép gỗ chất lượng cao, đa dạng chủng loại và kích thước.",
                    "Tư vấn giải pháp vật liệu ván ép cho xây dựng, nội thất, đóng gói và xuất khẩu.",
                    "Kiểm định chất lượng sản phẩm đạt tiêu chuẩn quốc tế (CARB, FSC, ISO).",
                    "Hỗ trợ vận chuyển, giao hàng tận nơi trên toàn quốc.",
                    "Hợp tác xuất khẩu ván ép sang các thị trường lớn như Mỹ, EU, Nhật Bản, Hàn Quốc.",
                    "Dịch vụ sau bán hàng: bảo hành, đổi trả, hỗ trợ kỹ thuật tận tình."
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start p-3 rounded border transition-all duration-300 hover:bg-[#f8f5f0]"
                      style={{ borderColor: '#c9b18c' }}
                    >
                      <div className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 mr-3 text-[#8b5a2b] mt-0.5" style={{ borderColor: '#c9b18c' }}>
                        <FiCheck size={12} />
                      </div>
                      <p className="text-gray-700 text-base md:text-lg leading-relaxed line-clamp-2 hover:line-clamp-none transition-all duration-300">
                        {activity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom scrollbar style */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #ccd7e4;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #a3b8cc;
        }
      `}</style>
    </section>
  );
};

export default HoatDongCuThe;
