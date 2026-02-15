'use client';

import React from 'react';

import { FaLinkedin, FaFacebook, FaTwitter } from 'react-icons/fa';
import Link from 'next/link';
import { motion, useAnimation, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }
};

const ProfileSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.25 });
  const controls = useAnimation();

  React.useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [inView, controls]);

  return (
    <section
      className="py-12 md:py-20 relative overflow-hidden bg-gradient-to-br from-[#f8f5f0] via-white to-[#f0e9e0]"
      ref={ref}
    >
      {/* Decorative Elements - giữ lại nhưng bỏ hiệu ứng màu mè */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-24 h-24 bg-[#d4a76a]/10 rounded-full opacity-10 blur-md"></div>
        <div className="absolute bottom-40 right-10 w-32 h-32 bg-[#8b5a2b]/10 rounded-full opacity-10 blur-md"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-[#d2b48c]/10 rounded-full opacity-10 blur-sm"></div>
      </div>

      <div className="container sm:px-6 md:px-8 max-w-5xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center">
          {/* Profile Content */}
          <motion.div
            className="rounded w-full shadow-sm border border-[#e5e5e5] bg-white"
            variants={fadeInUp}
            initial="hidden"
            animate={controls}
          >
            <div className="bg-white rounded overflow-hidden w-full">
              <div className="flex flex-col lg:flex-row">

                {/* Profile Text */}
                <motion.div
                  className="w-full p-5 sm:p-6 lg:p-8 flex flex-col justify-center"
                  variants={fadeInUp}
                  initial="hidden"
                  animate={controls}
                  transition={{ delay: 0.15 }}
                >
                  <div className="border-l-4 border-[#d4a76a]/60 pl-4">
                    <h2
                      className="block uppercase mb-2 text-2xl md:text-3xl lg:text-4xl"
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
                      Lisa Huyền
                    </h2>
                    <h3
                      className="text-base sm:text-lg text-[#164b5a] font-semibold"
                      style={{
                        fontFamily: "'Inter', sans-serif"
                      }}
                    >
                      CEO - Co Founder
                    </h3>
                  </div>

                  <div className="space-y-3 text-gray-800 text-sm font-medium sm:text-base leading-relaxed mt-4">
                    <p className="italic font-medium flex items-center">
                      <span>Tôi là Lisa Huyền,</span>
                    </p>
                    <p className="font-medium">
                      Tôi đã bắt đầu hành trình của mình hơn một thập kỷ trước, một
                      cuộc hành trình đầy những đêm trắng, những quyết định mạo hiểm
                      và những đổi mới không ngừng trong ngành gỗ và ván ép.
                    </p>
                    <p className="font-medium">
                      Đến nay, Plywood BMY không chỉ trở thành &ldquo;cánh én&rdquo; mà còn là biểu tượng tiên phong
                      trong lĩnh vực sản xuất và xuất khẩu ván ép chất lượng cao theo tiêu chuẩn quốc tế.
                    </p>
                    <p className="font-medium">
                      Chúng tôi đã cùng nhau chiến đấu trên thị trường quốc tế, chinh phục những
                      thị trường cao cấp và xây dựng tên tuổi của Việt Nam trong ngành công nghiệp gỗ thế giới.
                    </p>
                    <p className="font-bold text-[#1a4f67] border-l-4 border-[#d4a76a]/60 pl-3 text-base">
                      Và bạn - những đối tác đang tìm kiếm sản phẩm gỗ chất lượng cao và bền vững.
                    </p>
                    <p className="font-medium">
                      Hãy để chúng tôi là một phần trong dự án của bạn,
                      nơi mọi ý tưởng thiết kế đều có thể trở thành hiện thực với chất liệu gỗ tuyệt hảo.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center">
                    <Link href="/lien-he">
                      <div
                        className="rounded inline-block border border-[#d4a76a]/60"
                        style={{
                          background: 'white'
                        }}
                      >
                        <button
                          className="px-5 py-2.5 bg-white hover:bg-[#f8f5f0] text-[#8b5a2b] rounded transition duration-200 text-sm font-bold"
                          style={{
                            borderImage: "linear-gradient(to right, #CA9E21, #0A6486) 1",
                            borderWidth: "2px",
                            borderStyle: "solid",
                          }}
                        >
                          Liên hệ với tôi
                        </button>
                      </div>
                    </Link>

                    {/* Social Media Links */}
                    <div className="flex rou space-x-2 ml-4">
                      <a
                        href="#"
                        className="w-10 h-10 bg-white rounded flex items-center justify-center text-[#8b5a2b] hover:bg-[#8b5a2b] hover:text-white transition-colors"
                        style={{
                          border: "2px solid transparent",
                          backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
                          backgroundOrigin: "border-box",
                          backgroundClip: "padding-box, border-box",
                          borderRadius: "0.5rem", // Tương đương rounded-lg
                        }}
                      >
                        <FaLinkedin size={18} />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 bg-white rounded flex items-center justify-center text-[#8b5a2b] hover:bg-[#8b5a2b] hover:text-white transition-colors"
                        style={{
                          border: "2px solid transparent",
                          backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
                          backgroundOrigin: "border-box",
                          backgroundClip: "padding-box, border-box",
                          borderRadius: "0.5rem", // Tương đương rounded-lg
                        }}
                      >
                        <FaFacebook size={18} />
                      </a>
                      <a
                        href="#"
                        className="w-10 h-10 bg-white rounded flex items-center justify-center text-[#8b5a2b] hover:bg-[#8b5a2b] hover:text-white transition-colors"
                        style={{
                          border: "2px solid transparent",
                          backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
                          backgroundOrigin: "border-box",
                          backgroundClip: "padding-box, border-box",
                          borderRadius: "0.5rem", // Tương đương rounded-lg
                        }}
                      >
                        <FaTwitter size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
