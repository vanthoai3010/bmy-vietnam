import type { Config } from "tailwindcss";

export default {
  content: [
    // Nếu bạn dùng thư mục "app" ở root (Next.js 13)
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    // Nếu vẫn còn dùng thư mục "pages" (Next.js cũ) trong "src"
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    // Nếu bạn có thư mục "components" trong "src"
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    // Nếu bạn dùng App Router trong "src/app"
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    // Nếu bạn có thêm thư mục "modules" hay "common"...
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/common/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xl-custom': '1001px',
      },
      keyframes: {
        slideDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        zoomIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        slideDown: 'slideDown 0.3s ease-in-out',
        fadeIn: 'fadeIn 1s ease-in-out forwards',
        slideInLeft: 'slideInLeft 1s ease-in-out forwards',
        slideInRight: 'slideInRight 1s ease-in-out forwards',
        slideInUp: 'slideInUp 1s ease-in-out forwards',
        zoomIn: 'zoomIn 1s ease-in-out forwards',
      },
    },
  },
  plugins: [],
} satisfies Config;
