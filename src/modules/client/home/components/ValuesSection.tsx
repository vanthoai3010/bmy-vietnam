'use client'

import Image from 'next/image'
import React from 'react'
import { FaShieldAlt, FaCertificate, FaTools } from 'react-icons/fa'

const ValuesSection = () => {
    // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
    const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
    const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
    const borderColor = "#c9b18c" // Màu border cố định nhạt hơn
    const woodIconColor = "#8b5a2b"

    return (
        <section className='py-16 bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0] relative overflow-hidden'>
            {/* Bottom gold accent line */}
            <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[${borderColor}]`}></div>

            <div className="flex flex-col items-center justify-center max-w-6xl mx-auto px-4">
                {/* Tiêu đề */}
                <h2
                    className="text-2xl sm:text-4xl uppercase font-inter text-center mb-8 whitespace-nowrap"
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
                    Điều gì khiến chúng tôi khác biệt
                </h2>
                {/* <div className="w-12 h-[2px] -mt-5 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm"></div> */}

                {/* Nội dung */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 justify-center pb-10">
                    <div
                        className="rounded"
                        style={{
                            border: '1px solid transparent',
                            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'content-box, border-box',
                        }}
                    >
                        <div className="flex flex-col bg-white rounded-lg shadow-sm p-6 transition-transform h-full">
                            <div className="flex items-center mb-4">
                                <div
                                    className="rounded-full mr-4 border border-transparent"
                                    style={{
                                        backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                        backgroundOrigin: 'border-box',
                                        backgroundClip: 'content-box, border-box',
                                    }}
                                >
                                    <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                        <FaShieldAlt size={25} color={woodIconColor} />
                                    </div>
                                </div>
                                <h3
                                    className="text-xl font-semibold uppercase tracking-wider font-inter whitespace-nowrap"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                        display: "inline-block",
                                        letterSpacing: "0.7px",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    GỖ CHUẨN FSC
                                </h3>
                            </div>
                            <p className="text-gray-800 font-medium text-base text-left flex-1">
                                Tại <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                        display: "inline-block",
                                        letterSpacing: "0.7px",
                                        fontWeight: 700,
                                        textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                                    }}
                                >Plywood BMY</span>, chúng tôi chỉ sử dụng gỗ từ các vùng rừng trồng được chứng nhận bền vững. Chúng tôi cam kết bảo vệ môi trường sinh thái và đảm bảo nguồn nguyên liệu gỗ chất lượng cao cho các sản phẩm ván ép của chúng tôi.
                            </p>
                        </div>
                    </div>
                    <div className="rounded" style={{
                        border: '1px solid transparent',
                        backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'content-box, border-box'
                    }}>
                        <div className="flex flex-col bg-white rounded shadow-sm p-6 transition-transform h-full">
                            <div className="flex items-center mb-4">
                                <div style={{
                                    border: '1px solid transparent',
                                    backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                    backgroundOrigin: 'border-box',
                                    backgroundClip: 'content-box, border-box'
                                }} className="rounded-full mr-4">
                                    <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                        <FaCertificate size={28} color={woodIconColor} />
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold uppercase tracking-wider whitespace-nowrap"
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                        display: "inline-block",
                                        letterSpacing: "0.7px",
                                        whiteSpace: "nowrap",
                                        fontWeight: 700,
                                        textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                                    }}
                                >
                                    CÔNG NGHỆ HIỆN ĐẠI
                                </h3>
                            </div>
                            <p className="text-gray-800 font-medium text-base text-left flex-1">
                                Nhà máy sản xuất của chúng tôi được trang bị dây chuyền công nghệ hiện đại, tự động hóa cao, đảm bảo sản phẩm ván ép gỗ có độ chính xác và độ bền vượt trội. Chúng tôi không ngừng đổi mới quy trình sản xuất để tạo ra sản phẩm chất lượng cao nhất.
                            </p>
                        </div>
                    </div>
                    <div className="rounded" style={{
                        border: '1px solid transparent',
                        backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'content-box, border-box'
                    }}>
                        <div className="flex flex-col bg-white rounded shadow-sm p-6 transition-transform h-full">
                            <div className="flex items-center mb-4">
                                <div style={{
                                    border: '1px solid transparent',
                                    backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                    backgroundOrigin: 'border-box',
                                    backgroundClip: 'content-box, border-box'
                                }} className="rounded-full mr-4">
                                    <div className="bg-white p-3 rounded-full flex items-center justify-center">
                                        <FaTools size={28} color={woodIconColor} />
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold uppercase tracking-wider whitespace-nowrap"
                                    style={{
                                        background: "linear-gradient(90deg, #b08c5a, #a67c46, #7a624a)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                        color: "transparent",
                                        display: "inline-block",
                                        textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                                        fontWeight: 700,
                                        letterSpacing: "0.7px",
                                        whiteSpace: "nowrap"
                                    }}>
                                    SẢN PHẨM ĐA DẠNG
                                </h3>
                            </div>
                            <p className="text-gray-800 font-medium text-base text-left flex-1">
                                <span className="font-semibold text-[#8b5a2b]">Plywood BMY</span> cung cấp đa dạng các loại ván ép, ván dăm và ván MDF với nhiều kích thước và độ dày khác nhau. Sản phẩm của chúng tôi đáp ứng mọi nhu cầu từ nội thất cao cấp đến các ứng dụng công nghiệp.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ValuesSection