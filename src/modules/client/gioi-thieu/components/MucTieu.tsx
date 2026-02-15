'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { FaCheckCircle } from 'react-icons/fa';
import { motion, useAnimation, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.32, 0.72, 0, 1] } }
};

const fadeUpDelay = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.32, 0.72, 0, 1] } }
});

const MucTieu = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.18 });
  const controls = useAnimation();

  React.useEffect(() => {
    if (inView) controls.start('visible');
  }, [inView, controls]);

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 bg-gradient-to-b from-white to-[#f8f5f0] relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 left-10 w-24 h-24 bg-[#d4a76a]/20 rounded opacity-20 blur-xl"></div>
        <div className="absolute bottom-40 right-10 w-32 h-32 bg-[#8b5a2b]/20 rounded opacity-20 blur-xl"></div>
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-[#d2b48c]/20 rounded opacity-15 blur-lg"></div>
      </div>

      <div className="container max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          animate={controls}
        >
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
            Mục Tiêu
          </h2>
          {/* <div className="w-12 h-[2px] mt-1 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm" /> */}
        </motion.div>

        <motion.div
          className="rounded w-full shadow-sm"
          style={{
            border: '1px solid transparent',
            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'content-box, border-box',
          }}
          variants={fadeUpDelay(0.15)}
          initial="hidden"
          animate={controls}
        >
          <div className="bg-white rounded overflow-hidden w-full">
            <div className="flex flex-col lg:flex-row">
              {/* Phần bên trái - Văn bản */}
              <motion.div
                className="w-full lg:w-1/2 p-6 sm:p-8 lg:p-10 flex flex-col justify-center"
                variants={fadeUpDelay(0.25)}
                initial="hidden"
                animate={controls}
              >
                <div className="border-l-2 border-[#d4a76a]/40 pl-4 mb-6">
                  <h3
                    className="text-xl md:text-2xl font-bold mb-2"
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
                    ĐỒNG HÀNH CÙNG DOANH NGHIỆP
                  </h3>
                  <p
                    className="text-[#0f4344] text-base font-medium"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    CHẤT LƯỢNG VÀ BỀN VỮNG TRONG NGÀNH GỖ
                  </p>
                </div>

                <div className="space-y-5">
                  <motion.div
                    className="flex items-start space-x-3 p-4 rounded border border-gray-100 transition-all duration-300"
                    variants={fadeUpDelay(0.35)}
                    initial="hidden"
                    animate={controls}
                  >
                    <FaCheckCircle className="text-[#8b5a2b] mt-1 flex-shrink-0" size={18} />
                    <p className="text-gray-800 leading-relaxed text-base md:text-lg">
                      Cung cấp các sản phẩm ván ép chất lượng cao với đa dạng loại gỗ và kích thước,
                      đáp ứng tiêu chuẩn quốc tế về độ bền, an toàn và thân thiện với môi trường,
                      từ ván ép phủ Melamine, ván MDF đến ván dăm và ván ép phủ Veneer.
                    </p>
                  </motion.div>

                  <motion.div
                    className="flex items-start space-x-3 p-4 rounded border border-gray-100 transition-all duration-300"
                    variants={fadeUpDelay(0.45)}
                    initial="hidden"
                    animate={controls}
                  >
                    <FaCheckCircle className="text-[#8b5a2b] mt-1 flex-shrink-0" size={18} />
                    <p className="text-gray-800 leading-relaxed text-base md:text-lg">
                      Đồng hành cùng khách hàng trong việc tư vấn, thiết kế và cung cấp giải pháp gỗ công nghiệp
                      toàn diện cho các dự án nội thất, xây dựng và sản xuất đồ gỗ, với cam kết về chất lượng,
                      thẩm mỹ và tính bền vững.
                    </p>
                  </motion.div>
                </div>
              </motion.div>

              {/* Phần bên phải - Hình ảnh */}
              <motion.div
                className="w-full lg:w-1/2 relative"
                variants={fadeUpDelay(0.35)}
                initial="hidden"
                animate={controls}
              >
                <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f4344]/30 to-transparent z-10"></div>
                  <Image
                    src="/image/product/7.png"
                    alt="Nhà máy sản xuất ván ép gỗ"
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className=""
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-3 mt-6"
          variants={fadeUpDelay(0.5)}
          initial="hidden"
          animate={controls}
        >
          <div
            style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
            }}
            className="rounded"
          >
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-[#8b5a2b]">18+</p>
              <p className="text-sm text-gray-800">Năm kinh nghiệm</p>
            </div>
          </div>
          <div
            style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
            }}
            className="rounded"
          >
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-[#8b5a2b]">50+</p>
              <p className="text-sm text-gray-800">Dự án thành công</p>
            </div>
          </div>
          <div
            style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
            }}
            className="rounded"
          >
            <div className="bg-white p-4 rounded text-center h-full">
              <p className="text-2xl font-bold text-[#8b5a2b]">30+</p>
              <p className="text-sm text-gray-800">Quốc gia xuất khẩu</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MucTieu;
