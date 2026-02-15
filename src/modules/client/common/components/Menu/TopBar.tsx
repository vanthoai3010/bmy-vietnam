"use client";

import Link from "next/link";

const TopBar = () => {


  return (
    <div className="bg-[#D7031A] text-white hidden md:block">
      <div className="container mx-auto flex justify-center relative px-4 py-2">
        <Link
          href="/"
        >
            <div >
              <div className="text-white text-sm">Freeship đơn từ 45k, giảm nhiều hơn cùng <span className="text-white font-bold">FREESHIP</span> <span className="font-bold">XTRA</span></div>
            </div>
        </Link>

      </div>
    </div>
  );
};

export default TopBar;
