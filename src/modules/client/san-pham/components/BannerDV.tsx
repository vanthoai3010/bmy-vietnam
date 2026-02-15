'use client';

import React from 'react';

const BannerDV = () => {
    return (
        <div className="relative w-full h-[200px] md:h-[280px] overflow-hidden bg-[#4a3a2c]">
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-transparent z-10"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
                <h3 className="text-2xl uppercase tracking-wider md:text-3xl lg:text-2xl xl:text-4xl mb-4 font-semibold"
                style={{
                  background: "linear-gradient(90deg, #f0d9b5 0%, #e0c09f 50%, #d4a76a 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                  display: "inline-block"
                }}>
                    Danh sách sản phẩm
                </h3>

                <p className="text-[#f9f0e3] text-lg max-w-2xl text-center mt-4 font-light">
                    Giải pháp toàn diện về ván ép và sản phẩm gỗ công nghiệp 
                    với chất lượng vượt trội và dịch vụ chuyên nghiệp
                </p>
            </div>
        </div>
    );
};

export default BannerDV;
