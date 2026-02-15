'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaChevronDown } from 'react-icons/fa';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface AccordionItemProps {
  title: string;
  isOpen: boolean;
  toggleOpen: () => void;
  children: React.ReactNode;
  color: string;
}

const AccordionItem = ({
  title,
  isOpen,
  toggleOpen,
  children,
  color,
}: AccordionItemProps) => {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <div
        className={`flex items-center gap-4 py-5 cursor-pointer transition-all duration-200 ${isOpen ? 'bg-[#f8f5f0] rounded' : ''}`}
        onClick={toggleOpen}
      >
        <div
          className={` ${color} flex items-center justify-center flex-shrink-0`}
        >
          {/* No icon */}
        </div>
        <h3
          className="block uppercase mb-2 text-2xl md:text-2xl lg:text-2xl"
          style={{
            fontFamily: "'Inter', sans-serif",
            background:
              'linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            display: 'inline-block',
            textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px',
            fontWeight: 500,
            letterSpacing: '0.7px',
          }}
        >
          {title}
        </h3>
        <button
          className={`text-[#8b5a2b] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
            }`}
          tabIndex={-1}
          aria-label="Toggle accordion"
        >
          <FaChevronDown size={15} />
        </button>
      </div>
      {isOpen && (
        <div className="overflow-hidden bg-[#f8f5f0] rounded">
          <div className="pl-16 pr-4 py-5">
            <div className="text-gray-700 leading-relaxed font-medium">
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.33, 1, 0.68, 1] },
  },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: [0.33, 1, 0.68, 1] },
  },
};

const MissionAccordion = () => {
  const [openSection, setOpenSection] = useState<string>('vision');

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? '' : section);
  };

  // Intersection Observer for main content
  const { ref: mainRef, inView: mainInView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  // Intersection Observer for image
  const { ref: imgRef, inView: imgInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Intersection Observer for stats
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div className="bg-gradient-to-b from-white to-[#f8f5f0] py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2
              className="block uppercase mb-2 text-2xl md:text-3xl lg:text-4xl"
              style={{
                fontFamily: "'Inter', sans-serif",
                background:
                  'linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                display: 'inline-block',
                textShadow: 'rgba(125, 75, 40, 0.08) 0px 0px 2px',
                fontWeight: 500,
                letterSpacing: '0.7px',
              }}
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
            >
              Sứ mệnh của chúng tôi
            </motion.h2>
            {/* <div className="w-12 h-[2px] mt-1 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm" /> */}
          </div>
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            {/* Left side - Accordion */}
            <motion.div
              className="w-full lg:w-1/2"
              ref={mainRef}
              variants={fadeInUp}
              initial="hidden"
              animate={mainInView ? 'visible' : 'hidden'}
            >
              <div
                className="h-full rounded"
                style={{
                  border: '1px solid transparent',
                  backgroundImage:
                    'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                  backgroundOrigin: 'border-box',
                  backgroundClip: 'content-box, border-box',
                }}
              >
                <div className="bg-white rounded shadow-sm p-5 h-full">
                  <AccordionItem
                    title="TẦM NHÌN"
                    isOpen={openSection === 'vision'}
                    toggleOpen={() => toggleSection('vision')}
                    color="bg-[#0f4344]/30"
                  >
                    <p className="text-xl md:text-xl text-gray-800">
                      Chúng tôi tập trung vào chất lượng sản phẩm và sự hài lòng của khách hàng,
                      hướng đến việc trở thành nhà sản xuất ván ép và sản phẩm gỗ công nghiệp
                      hàng đầu tại Việt Nam và khu vực Đông Nam Á.
                    </p>
                    <div className="mt-4 p-4 bg-[#f0d9b5]/30 rounded border-l-4 border-[#8b5a2b]">
                      <p className="italic text-[#8b5a2b] text-lg font-semibold">
                        &ldquo;Chúng tôi hướng tới một tương lai nơi các sản phẩm gỗ Việt Nam được công nhận trên toàn cầu về chất lượng và tính bền vững.&rdquo;
                      </p>
                    </div>
                  </AccordionItem>

                  <AccordionItem
                    title="SỨ MỆNH"
                    isOpen={openSection === 'mission'}
                    toggleOpen={() => toggleSection('mission')}
                    color="bg-[#e0c09f]/30"
                  >
                    <p className="text-lg md:text-xl text-gray-800">
                      Sứ mệnh của chúng tôi là cung cấp các sản phẩm ván ép và gỗ công nghiệp chất lượng cao,
                      đáp ứng nhu cầu đa dạng của khách hàng trong nước và quốc tế, đồng thời cam kết với
                      các tiêu chuẩn bền vững về môi trường và trách nhiệm xã hội.
                    </p>
                    <p className="mt-3 text-lg md:text-xl">
                      Chúng tôi không ngừng đổi mới công nghệ sản xuất, nâng cao chất lượng sản phẩm,
                      và phát triển các giải pháp gỗ thông minh, thân thiện với môi trường.
                    </p>
                  </AccordionItem>

                  <AccordionItem
                    title="GIÁ TRỊ CỐT LÕI"
                    isOpen={openSection === 'values'}
                    toggleOpen={() => toggleSection('values')}
                    color="bg-[#d4a76a]/30"
                  >
                    <ul className="space-y-4">
                      <li className="flex items-start">
                        {/* No icon */}
                        <div>
                          <p className="font-bold text-gray-900 text-lg">Chất lượng vượt trội</p>
                          <p className="text-gray-800 text-base font-medium">
                            Cam kết sản xuất các sản phẩm gỗ và ván ép với chất lượng cao nhất, đáp ứng các tiêu chuẩn quốc tế.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        {/* No icon */}
                        <div>
                          <p className="font-bold text-gray-900 text-lg">Phát triển bền vững</p>
                          <p className="text-gray-800 text-base font-medium">
                            Sử dụng nguyên liệu từ các nguồn có chứng nhận và quy trình sản xuất thân thiện với môi trường.
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        {/* No icon */}
                        <div>
                          <p className="font-bold text-gray-900 text-lg">Đổi mới liên tục</p>
                          <p className="text-gray-800 text-base font-medium">
                            Không ngừng nghiên cứu và áp dụng công nghệ mới để nâng cao chất lượng sản phẩm và hiệu quả sản xuất.
                          </p>
                        </div>
                      </li>
                    </ul>
                  </AccordionItem>
                </div>
              </div>
            </motion.div>

            {/* Right side - Image */}
            <motion.div
              className="w-full lg:w-1/2"
              ref={imgRef}
              variants={fadeIn}
              initial="hidden"
              animate={imgInView ? 'visible' : 'hidden'}
            >
              <div className="h-full flex flex-col">
                <div
                  style={{
                    border: '1px solid transparent',
                    borderRadius: '0.5rem',
                    backgroundImage:
                      'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                    backgroundOrigin: 'border-box',
                    backgroundClip: 'content-box, border-box',
                    flexGrow: 1,
                  }}
                  className="flex-grow"
                >
                  <div className="rounded overflow-hidden relative h-full">
                    <Image
                      src="/image/product/6.png"
                      alt="Sản phẩm ván ép chất lượng cao"
                      width={600}
                      height={450}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <motion.div
                  className="grid grid-cols-3 gap-3 mt-3"
                  ref={statsRef}
                  variants={fadeInUp}
                  initial="hidden"
                  animate={statsInView ? 'visible' : 'hidden'}
                >
                  <div
                    style={{
                      border: '1px solid transparent',
                      backgroundImage:
                        'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box',
                      borderRadius: '0.375rem',
                    }}
                  >
                    <div className="bg-white p-3 rounded text-center h-full">
                      <p className="text-3xl font-bold text-[#8b5a2b]">18+</p>
                      <p className="text-sm font-medium text-gray-800">
                        Năm kinh nghiệm
                      </p>
                    </div>
                  </div>
                  <div
                    style={{
                      border: '1px solid transparent',
                      backgroundImage:
                        'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box',
                      borderRadius: '0.375rem',
                    }}
                  >
                    <div className="bg-white p-3 rounded text-center h-full">
                      <p className="text-3xl font-bold text-[#8b5a2b]">200+</p>
                      <p className="text-sm font-medium text-gray-800">
                        Khách hàng
                      </p>
                    </div>
                  </div>
                  <div
                    style={{
                      border: '1px solid transparent',
                      backgroundImage:
                        'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box',
                      borderRadius: '0.375rem',
                    }}
                  >
                    <div className="bg-white p-3 rounded text-center h-full">
                      <p className="text-3xl font-bold text-[#8b5a2b]">30+</p>
                      <p className="text-sm font-medium text-gray-800">
                        Quốc gia xuất khẩu
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionAccordion;