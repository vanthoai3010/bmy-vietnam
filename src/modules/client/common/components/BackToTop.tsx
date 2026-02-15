"use client";

import React, { use, useEffect, useState } from 'react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  // Show button when scrollY > 300
  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Lên đầu trang"
      className={`
        fixed z-50
        right-2 bottom-6
        sm:right-4 sm:bottom-6
        bg-gradient-to-tr from-[#164b5a] to-[#164b5a]
        text-white rounded-lg shadow-lg
        p-2 sm:p-3
        transition-all duration-300
        hover:scale-110 hover:shadow-2xl
        focus:outline-none
        ${visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
      `}
      style={{
        boxShadow: '0 4px 16px rgba(140, 90, 43, 0.18)',
      }}
      tabIndex={visible ? 0 : -1}
    >
      {/* Up arrow SVG */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 sm:w-6 sm:h-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
};

export default BackToTop;