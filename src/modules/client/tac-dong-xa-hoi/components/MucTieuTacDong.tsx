'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaLeaf, FaHandsHelping, FaBalanceScale, FaShieldAlt, FaGlobeAmericas, FaHandshake, FaUsers } from 'react-icons/fa';

const MucTieuTacDong = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  
  const goals = [
    {
      title: "Tôn trọng nhân quyền và môi trường làm việc công bằng",
      description: "Tôn trọng nhân quyền và môi trường làm việc công bằng. Tôn trọng hệ sinh thái và thúc đẩy sự đa dạng sinh học, thực hành nông nghiệp bền vững. Tôn trọng và cải thiện tác động của địa phương.",
      color: "blue",
      icon: <FaBalanceScale className="text-blue-600" size={20} />
    },
    {
      title: "Đảm bảo quyền con người",
      description: "Đảm bảo rằng quyền con người được bảo vệ ở bất kỳ giai đoạn sản xuất nào, người lao động được hưởng điều kiện làm việc tốt và công bằng và nông dân sản xuất nhỏ nhận được một phần công bằng. Cải thiện sinh kế của hàng ngàn nông dân và công nhân sản xuất nhỏ bằng cách cung cấp phương tiện cho các dự án cộng đồng xã hội và trao quyền cho người dân.",
      color: "green",
      icon: <FaShieldAlt className="text-green-600" size={20} />
    },
    {
      title: "Trách nhiệm xã hội doanh nghiệp",
      description: "Cam kết thực hiện trách nhiệm xã hội của doanh nghiệp bằng cách định hướng mô hình kinh doanh theo các hoạt động có trách nhiệm. Tôn trọng nhân quyền và cung cấp điều kiện làm việc tốt để cải thiện phúc lợi của người lao động.",
      color: "yellow",
      icon: <FaHandshake className="text-amber-600" size={20} />
    },
    {
      title: "Bảo vệ môi trường",
      description: "Tôn trọng môi trường, đa dạng sinh học và khí hậu bằng cách chịu trách nhiệm về các tác động môi trường và chuyển đổi dần dần thực hiện các phương pháp sản xuất bền vững.",
      color: "purple",
      icon: <FaLeaf className="text-purple-600" size={20} />
    },
    {
      title: "Phát triển bền vững địa phương",
      description: "Hành động vì sự phát triển bền vững của địa phương thông qua việc tạo việc làm và là người bạn đồng hành giúp sức cho người dân bản địa.",
      color: "red",
      icon: <FaGlobeAmericas className="text-red-600" size={20} />
    },
    {
      title: "Đạo đức kinh doanh",
      description: "Tích hợp các hoạt động thu mua có trách nhiệm và đạo đức dựa trên sự tôn trọng lẫn nhau với các nhà cung cấp và làm việc với các đối tác ủng hộ các hoạt động xã hội và môi trường có trách nhiệm.",
      color: "indigo",
      icon: <FaHandsHelping className="text-indigo-600" size={20} />
    },
    {
      title: "Thúc đẩy giá trị dân chủ",
      description: "Ủng hộ cơ chế đại diện trong hoạt động sản xuất để thúc đẩy các giá trị dân chủ.",
      color: "pink",
      icon: <FaUsers className="text-pink-600" size={20} />
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-2"
            style={{
              background: "linear-gradient(90deg, rgb(212, 175, 55) 0%, rgb(106, 141, 86) 50%, rgb(17, 110, 143) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              display: "inline-block"
            }}>
            Mục tiêu tác động xã hội
          </h2>
          <div className="h-[1.5px] w-24 bg-gradient-to-r from-blue-400 to-green-400 mx-auto mb-4"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-base">
            Chúng tôi cam kết tạo ra những tác động tích cực đến xã hội và môi trường thông qua các hoạt động kinh doanh bền vững
          </p>
        </div>

        {/* Main content container with border */}
        <div className="p-[1px] rounded bg-gradient-to-r from-blue-200 via-green-100 to-blue-200 shadow-sm">
          <div className="bg-white rounded overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left side - Image */}
              <div className="w-full md:w-2/5 flex items-center justify-center">
                <div className="w-full h-full">
                  <div className="relative aspect-[4/3] w-full h-full">
                    <Image
                      src="/img/9.png"
                      alt="Phát triển bền vững"
                      fill
                      style={{ objectFit: 'cover', objectPosition: 'center' }}
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="transition-transform duration-700 hover:scale-102"
                    />
                  </div>
                </div>
              </div>

              {/* Right side - Goals list */}
              <div className="w-full md:w-3/5 p-6 sm:p-8">
                <div className="border-l-2 border-blue-100 pl-4 mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2"
                    style={{
                      background: "linear-gradient(90deg, #d4af37 0%, #6a8d56 50%, #116e8f 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      color: "transparent",
                      display: "inline-block"
                    }}>
                    Các mục tiêu của chúng tôi
                  </h3>
                  <p className="text-blue-600 text-base">
                    Tạo tác động tích cực đến xã hội và môi trường
                  </p>
                </div>
                
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {goals.map((goal, index) => (
                    <div
                      key={index}
                      className={`rounded border border-gray-100 hover:border-${goal.color.toLowerCase()}-200 transition-all duration-300 overflow-hidden`}
                    >
                      <div 
                        className="flex items-center cursor-pointer p-3"
                        onClick={() => setActiveCard(activeCard === index ? null : index)}
                      >
                        <div className={`w-8 h-8 rounded-full bg-${goal.color.toLowerCase()}-50 flex items-center justify-center flex-shrink-0 mr-3`}>
                          {goal.icon}
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-gray-800 font-medium text-base">{goal.title}</h4>
                        </div>
                        <div className={`transform transition-transform ${activeCard === index ? 'rotate-180' : ''}`}>
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 10L4 6H12L8 10Z" fill="#718096"/>
                          </svg>
                        </div>
                      </div>
                      
                      {activeCard === index && (
                        <div className="px-3 pb-3 pt-0">
                          <div className="pl-11">
                            <div className="text-gray-600 text-base leading-relaxed border-l border-gray-200 pl-3">
                              {goal.description}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats section below main content */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="p-[1px] rounded bg-gradient-to-r from-blue-300 to-blue-500">
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-blue-600">500+</p>
              <p className="text-sm text-gray-600">Nông dân</p>
            </div>
          </div>
          <div className="p-[1px] rounded bg-gradient-to-r from-green-300 to-green-500">
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-green-600">30+</p>
              <p className="text-sm text-gray-600">Dự án thành công</p>
            </div>
          </div>
          <div className="p-[1px] rounded bg-gradient-to-r from-amber-300 to-amber-500">
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-amber-600">5+</p>
              <p className="text-sm text-gray-600">Vùng miền</p>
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

export default MucTieuTacDong;
