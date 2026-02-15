'use client';

import React from 'react';
import BannerGioiThieu from './components/BannerGioiThieu';
import ProfileSection from './components/ProfileSection';
import MissionAccordion from './components/SuMenh';
import MucTieu from './components/MucTieu';
import AboutUs from '../home/components/AboutUs';
import Contact from '../home/components/Contact';

export const GioiThieu = () => {
  return (
    <div className="overflow-hidden bg-white">
      <BannerGioiThieu />
      <div>
        <ProfileSection />
      </div>
      <div>
        <AboutUs />
      </div>
      <div>
        <MissionAccordion />
      </div>
      <div>
        <MucTieu />
      </div>
      <div>
        <Contact />
      </div>
    </div>
  );
};

export default GioiThieu;
