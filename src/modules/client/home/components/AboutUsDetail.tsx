'use client'

import Image from 'next/image'
import React from 'react'
import useIntersectionObserver from '../hooks/useIntersectionObserver'
import { FaLeaf, FaIndustry, FaRecycle } from 'react-icons/fa'

const AboutUsDetail = () => {
    const { sectionRef, isVisible } = useIntersectionObserver()
    
    // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
    const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
    const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
    const borderColor = "#c9b18c" // Màu border cố định nhạt hơn
    const woodIconColor = "#8b5a2b"

    return (
        <section
            ref={sectionRef}
            className="py-16 md:py-24 bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0] relative overflow-hidden"
        >
            {/* Subtle background patterns */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-r from-[#d2b48c]/5 to-[#8b5a2b]/5 rounded blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-[#d2b48c]/5 to-[#8b5a2b]/5 rounded blur-3xl translate-x-1/2 translate-y-1/2"></div>
            
            <div className="max-w-6xl mx-auto px-4 relative z-10">
                {/* Tầm nhìn và Sứ mệnh */}
                <div className="flex flex-col md:flex-row gap-8 mb-10">
                    {/* Sứ mệnh */}
                    <div className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'} flex-1`}>
                        <div className="rounded h-full" style={{
                          border: '1px solid transparent',
                          backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                          backgroundOrigin: 'border-box',
                          backgroundClip: 'content-box, border-box'
                        }}>
                            <div className="bg-white rounded p-6 h-full">
                                <h3
                                    className="text-2xl uppercase tracking-wider mb-6"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        background: "linear-gradient(90deg, #b08c5a, #a67c46, #7a624a)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                        color: "transparent",
                                        display: "inline-block",
                                        textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                                        fontWeight: 700,
                                        letterSpacing: "0.7px"
                                    }}
                                >
                                    Sứ mệnh
                                </h3>

                                <ul className="flex flex-col gap-6">
                                    <li className="flex items-center gap-5 transition-all duration-300 hover:translate-x-1">
                                        <div className="flex-shrink-0">
                                            <div className="rounded-full" style={{
                                              border: '1px solid transparent',
                                              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                              backgroundOrigin: 'border-box',
                                              backgroundClip: 'content-box, border-box'
                                            }}>
                                                <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                                    <FaLeaf size={24} color={woodIconColor} />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-base font-medium text-gray-800 leading-relaxed">
                                            Sản xuất và cung cấp ván ép gỗ công nghiệp chất lượng cao, thân thiện với môi trường, đáp ứng nhu cầu xây dựng và nội thất hiện đại.
                                        </p>
                                    </li>
                                    <li className="flex items-center gap-5 transition-all duration-300 hover:translate-x-1">
                                        <div className="flex-shrink-0">
                                            <div className="rounded-full" style={{
                                              border: '1px solid transparent',
                                              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                              backgroundOrigin: 'border-box',
                                              backgroundClip: 'content-box, border-box'
                                            }}>
                                                <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                                    <FaIndustry size={24} color={woodIconColor} />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-base font-medium text-gray-800 leading-relaxed">
                                            Ứng dụng công nghệ tiên tiến trong sản xuất ván ép, nâng cao chất lượng, đa dạng hóa sản phẩm và mở rộng thị trường xuất khẩu.
                                        </p>
                                    </li>
                                    <li className="flex items-center gap-5 transition-all duration-300 hover:translate-x-1">
                                        <div className="flex-shrink-0">
                                            <div className="rounded-full" style={{
                                              border: '1px solid transparent',
                                              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                              backgroundOrigin: 'border-box',
                                              backgroundClip: 'content-box, border-box'
                                            }}>
                                                <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                                    <FaRecycle size={24} color={woodIconColor} />
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-base font-medium text-gray-800 leading-relaxed">
                                            Phát triển bền vững với nguồn nguyên liệu gỗ được chứng nhận, góp phần bảo vệ môi trường và nâng cao giá trị ngành gỗ Việt Nam trên thị trường quốc tế.
                                        </p>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Tầm nhìn */}
                    <div className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'} flex-1`}>
                        <div className="rounded h-full" style={{
                          border: '1px solid transparent',
                          backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                          backgroundOrigin: 'border-box',
                          backgroundClip: 'content-box, border-box'
                        }}>
                            <div className="bg-white rounded p-6 h-full">
                                <h3 className="text-2xl uppercase tracking-wider mb-6"
                                    style={{
                                        background: "linear-gradient(90deg, #b08c5a, #a67c46, #7a624a)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                        color: "transparent",
                                        display: "inline-block",
                                        textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                                        fontWeight: 700,
                                        letterSpacing: "0.7px"
                                    }}>
                                    Tầm nhìn
                                </h3>

                                <p className="text-base font-medium text-gray-800 leading-relaxed">
                                    Với <span className="font-bold text-[#8b5a2b]">Plywood BMY</span>, chúng tôi hướng đến trở thành đơn vị hàng đầu trong lĩnh vực sản xuất và cung cấp ván ép gỗ công nghiệp, ván dăm và ván MDF chất lượng cao. Cam kết đổi mới công nghệ, nâng cao chất lượng sản phẩm, dịch vụ và phát triển bền vững cùng môi trường, góp phần đưa ngành gỗ Việt Nam vươn tầm quốc tế.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hình ảnh */}
                <div className={`transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                    <div className="rounded overflow-hidden" style={{
                      border: '1px solid transparent',
                      backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box'
                    }}>
                        <div className="relative w-full h-[500px] rounded overflow-hidden">
                            <Image
                                src="/img/product/2.png"
                                alt="Nhà máy sản xuất ván ép gỗ Plywood BMY"
                                fill
                                className="object-cover transition-transform duration-700 hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 100vw"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Bottom gold accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-[1px]" style={{
              backgroundImage: 'linear-gradient(to right, #CA9E21, #0A6486)'
            }}></div>
        </section>
    )
}

export default AboutUsDetail