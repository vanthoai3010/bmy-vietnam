"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const staticBanners = [
  "/image/banner-1.avif",
  "/image/banner-2.avif",
  "/image/banner-3.avif",
];

const HeroOverlay = () => (
  <div className="absolute inset-0 flex flex-col justify-center items-start px-8 z-10">
    <span className="bg-[#e74c3c] text-white px-4 py-1 rounded mb-4 text-lg font-medium shadow">
      Najlepszy ceny
    </span>
    <h1 className="text-5xl md:text-7xl font-bold text-black mb-6 drop-shadow-lg">
      Hurtownia<br />zabawek w<br />Polsce
    </h1>
    <div className="bg-yellow-100 text-black px-4 py-2 rounded mb-6 text-lg shadow">
      *ceny na stronie netto, podatek zostanie uwzględniony przy składaniu zamówienia
    </div>
    <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full text-lg font-semibold shadow transition">
      Kupuj teraz
    </button>
  </div>
);

const Carousel = () => {
  return (
    <div
      className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[560px] overflow-hidden relative"
      aria-label="Carousel banner khuyến mãi"
    >
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        allowTouchMove={false}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        className="w-full h-full"
      >
        {staticBanners.map((src, idx) => (
          <SwiperSlide key={idx}>
            <img
              src={src}
              alt={`Banner ${idx + 1}`}
              className="w-full h-full object-cover"
              draggable={false}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Overlay text */}
      <HeroOverlay />
    </div>
  );
};

export default Carousel;
