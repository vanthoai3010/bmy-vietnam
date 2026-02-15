// Dữ liệu tĩnh cho số điện thoại, Zalo, Youtube và Facebook
export const PhoneNumber = () => {
  return (
    <div>
      <div
        className="
          fixed z-50
          flex flex-col
          gap-5 sm:gap-14
          right-2 bottom-60
          sm:right-6 sm:bottom-[200px]
        "
        style={{
          // fallback for mobile: override with tailwind if possible
        }}
      >
        {/* Zalo Button */}
        <div className="relative group ml-auto">
          <a
            href="https://zalo.me/02253929929"
            className="relative flex items-center"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={0}
            aria-label="Liên hệ qua Zalo"
          >
            {/* Vòng tròn lan tỏa cho Zalo */}
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-1"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-2"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-3"></div>
            <img src="/image/zalo-color.png" alt="Zalo" className="w-8 h-8 sm:w-10 sm:h-10 shadow-md rounded-full relative animate-wiggle" />
          </a>
        </div>

        {/* Phone Button */}
        <div className="relative group ml-auto">
          <a
            href="tel:02253929929"
            className="relative flex items-center"
            tabIndex={0}
            aria-label="Gọi số điện thoại: 0225 3929 929"
          >
            {/* Vòng tròn lan tỏa */}
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-1"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-2"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-3"></div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-tr from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg relative animate-wiggle">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5 text-white">
                <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
              </svg>
            </div>
          </a>
        </div>

        {/* Facebook Button */}
        <div className="relative group ml-auto">
          <a
            href="https://www.facebook.com/nhamaybmyvietnam/"
            className="relative flex items-center"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={0}
            aria-label="Liên hệ qua Facebook"
          >
            {/* Vòng tròn lan tỏa cho Facebook */}
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-1"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-2"></div>
            <div className="absolute inset-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full animate-ripple-3"></div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#1877F3] rounded-full flex items-center justify-center shadow-md relative animate-wiggle">
              {/* Facebook SVG */}
              <img
                src="/image/fb-icon.png"
                alt="Facebook"
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                loading="lazy"
              />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};