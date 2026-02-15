'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Banner from './components/Banner';
import MucTieuTacDong from './components/MucTieuTacDong';
import Contact from '../home/components/Contact';

const TacDongXaHoi = () => {
  // Refs for each section
  const bannerRef = useRef<HTMLDivElement>(null);
  const mucTieuRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      }
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -80 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        duration: 0.9, 
        ease: [0.22, 1, 0.36, 1] 
      }
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.2 });

    // Observe all refs
    [bannerRef, mucTieuRef, contactRef].forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    // Clean up
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
    >
      <motion.div 
        ref={bannerRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Banner />
      </motion.div>
      
      <motion.div 
        ref={mucTieuRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, x: -50 },
          visible: { 
            opacity: 1, 
            x: 0, 
            transition: { 
              duration: 0.8, 
              ease: [0.6, 0.05, 0.01, 0.9] 
            } 
          }
        }}
      >
        <MucTieuTacDong />
      </motion.div>
      <motion.div 
        ref={contactRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { 
            opacity: 1, 
            y: 0, 
            transition: { 
              duration: 0.8, 
              ease: [0.6, 0.05, 0.01, 0.9] 
            } 
          }
        }}
      >
        <Contact/>
      </motion.div>
    </motion.div>
  );
};

export default TacDongXaHoi;