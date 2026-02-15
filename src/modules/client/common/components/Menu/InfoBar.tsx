"use client";
import Link from "next/link";
import { FiPackage } from "react-icons/fi";

export default function InfoBar() {
  return (
    <div className="bg-[#0a0a0a] text-white border-b border-blue-500/80 w-full">
      <div className="container mx-auto flex items-center justify-between py-4 px-4">
        {/* Left: Icon + Text */}
        <div className="flex items-center space-x-2">
          <FiPackage className="text-white text-xl" />
          <span className="text-sm font-extralight">Global shipping</span>
        </div>
        {/* Right: Links */}
        <div className="flex items-center space-x-16">
          <Link href="#" className="underline underline-offset-2 hover:text-blue-400 transition-colors text-sm">About us</Link>
          <Link href="#" className="underline underline-offset-2 hover:text-blue-400 transition-colors text-sm">Contact</Link>
          <Link href="#" className="underline underline-offset-2 hover:text-blue-400 transition-colors text-sm">Help</Link>
        </div>
      </div>
    </div>
  );
}