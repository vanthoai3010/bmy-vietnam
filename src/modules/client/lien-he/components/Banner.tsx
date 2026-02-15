'use client';

import React from 'react';

const Banner = () => {
    return (
        <div
            className="relative w-full h-[200px] md:h-[280px] overflow-hidden"
            style={{
                background: "#0E3F46",
            }}
        >
            {/* Hiệu ứng ánh sáng nhẹ từ trên xuống */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/10 z-10"></div>

            {/* Họa tiết vân ánh sáng nếu muốn thêm hiệu ứng đắt tiền */}
            {/* <div className="absolute inset-0 bg-[url('/path-to-texture.png')] opacity-10 mix-blend-overlay z-10" /> */}

            {/* Nội dung */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
                <h3
                    className="text-2xl uppercase tracking-wider md:text-3xl lg:text-3xl font-bold relative"
                    style={{
                        background: 'linear-gradient(90deg, rgb(239, 215, 157) 0%, rgb(175, 200, 219) 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        color: 'transparent',
                        display: 'inline-block',
                        opacity: 1,
                        filter: 'blur(0px)',
                        transform: 'none',
                    }}
                >
                    Liên hệ với chúng tôi
                </h3>
            </div>
        </div>
    );
};

export default Banner;
