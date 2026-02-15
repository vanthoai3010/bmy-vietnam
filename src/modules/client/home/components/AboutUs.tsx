'use client'

import Image from 'next/image'
import React from 'react'

const AboutUs = () => {
  // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
  const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
  const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
  const borderGradient = "from-transparent via-[#d2b48c] to-transparent"

  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-[#f8f5f0] to-[#ece6db]">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h3
            className="block uppercase mb-2 text-2xl md:text-3xl lg:text-4xl" style={{
              fontFamily: "'Inter', sans-serif",
              background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
              letterSpacing: "0.7px",
            }}
          >
            VỀ CHÚNG TÔI
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
          {/* Left: Text Content */}
          <div className="flex flex-col gap-8">
            <p className="text-xl text-gray-800 font-medium max-w-4xl mx-auto leading-relaxed">
              Tại <span style={{
                fontFamily: "'Inter', sans-serif",
                background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                display: "inline-block",
                letterSpacing: "0.7px",
              }}>Plywood BMY</span>, chúng tôi là đơn vị tiên phong trong lĩnh vực sản xuất ván ép gỗ công nghiệp chất lượng cao, ứng dụng công nghệ hiện đại và quy trình thân thiện với môi trường.
            </p>

            <p className="text-xl text-gray-800 font-medium max-w-4xl mx-auto leading-relaxed">
              Nguyên liệu gỗ được tuyển chọn kỹ lưỡng từ các vùng rừng trồng bền vững, đảm bảo nguồn cung ổn định và chất lượng vượt trội cho các sản phẩm ván ép, ván dăm, ván MDF.
            </p>

            <p className="text-xl text-gray-800 font-medium max-w-4xl mx-auto leading-relaxed">
              <span className="font-semibold text-[#103a41]">Plywood BMY</span> cam kết mang đến giải pháp gỗ công nghiệp toàn diện cho ngành xây dựng, nội thất và xuất khẩu, đáp ứng tiêu chuẩn quốc tế về độ bền, an toàn và thẩm mỹ.
            </p>

            <div className="flex items-center mt-4">
              <div className="mr-16">
                <h3
                  className="text-5xl font-bold tracking-wider font-inter"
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
                  18+
                </h3>
                <p className="text-gray-800 uppercase tracking-wider text-sm mt-1">
                  Năm kinh nghiệm
                </p>
              </div>
              <div>
                <h3 className="text-3xl font-extrabold font-inter" style={{
                fontFamily: "'Inter', sans-serif",
                background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                display: "inline-block",
                letterSpacing: "0.7px",
              }}>
                  Plywood BMY
                </h3>
                <p className="text-gray-800 italic mt-1">Since 2005</p>
              </div>
            </div>
          </div>

          {/* Right: Image section */}
          <div className="relative">
            <div style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)', backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box'
            }} className="rounded">
              <div className="relative overflow-hidden rounded shadow-xl">
                <Image
                  src="/image/product/1.png"
                  alt="Nhà máy sản xuất ván ép gỗ"
                  width={600}
                  height={500}
                  className="w-full h-[500px] object-cover"
                  priority
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gold accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${borderGradient}`}></div>
    </section>
  )
}

export default AboutUs
