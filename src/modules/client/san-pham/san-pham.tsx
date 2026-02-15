'use client';

import React from 'react';
import BannerDV from './components/BannerDV';
import Contact from '../home/components/Contact';
import PricingSection from '../home/components/PricingSection';

const SanPham = () => {
  return (
    <div>
        <BannerDV/>
        <PricingSection/>
        <Contact/>
    </div>
  );
};

export default SanPham;