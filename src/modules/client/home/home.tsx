'use client'

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BannerHome from "./components/BannerHome";
import NewsAboutUs from "./components/NewsAboutUs";
import PricingSection from "./components/PricingSection";
import ValuesSection from "./components/ValuesSection";
import Contact from "./components/Contact";
import ProductListSection from "../products/ProductListSection";
import Category_Home from "./components/Category_Home";
import CategorySection from "./components/CategorySection";
import DanhMucVanEp from "./components/DanhMucVanEp";
import VanEpNoiBat from "./components/VanEpNoiBat";
import HeroSection from "./components/hero-section";

const Home = () => {
  return (
    <div>
      <BannerHome/>
      <DanhMucVanEp />
      <ValuesSection/>
      <VanEpNoiBat />
      <PricingSection/>
      <HeroSection />
      <NewsAboutUs/>
      <CategorySection />
      <Contact/>
      
    </div>
  );
};

export default Home;
