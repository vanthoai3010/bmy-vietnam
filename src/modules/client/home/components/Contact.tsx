'use client';

import React, { useState } from 'react';
import { FaArrowRight, FaUser, FaEnvelope, FaPhone, FaComment } from 'react-icons/fa';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Contact = () => {
  // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
  const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
  const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
  const borderColor = "#c9b18c" // Màu border cố định nhạt hơn
  const woodIconColor = "#8b5a2b"

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 48 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.9,
        ease: "easeOut",
        staggerChildren: 0.15,
      },
    },
  };

  const childVariants: Variants = {
    hidden: { opacity: 0, y: 32, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "tween",
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.18,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setFormFeedback({
        type: 'success',
        message: 'Tin nhắn của bạn đã được gửi thành công!'
      });

      // Reset form
      setFormState({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      // Clear feedback after 5 seconds
      setTimeout(() => {
        setFormFeedback(null);
      }, 5000);
    }, 1500);
  };

  return (
    <section
      ref={ref}
      className="py-20 relative overflow-hidden bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0]"
    >
      {/* Bottom gold accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[${borderColor}]`}></div>

      <div className='container mx-auto px-4 relative z-10'>
        <motion.div
          className="w-full max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Header */}
          <motion.div className="text-center mb-10" variants={childVariants}>
            <motion.h2
              className="text-2xl sm:text-4xl uppercase text-center mb-1"
              style={{
                fontFamily: "'Inter', sans-serif",
                background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                display: "inline-block",
                letterSpacing: "0.7px",
              }}
            >
              Liên hệ
            </motion.h2>

            {/* <div className="w-12 h-[2px] mt-1 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm" /> */}
          </motion.div>


          {/* Form Card */}
          <motion.form
            onSubmit={handleSubmit}
            style={{
              border: '1px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
            }}
            variants={childVariants}
          >
            <div className="bg-white p-6 md:p-8">
              {/* Form fields */}
              <motion.div className='flex flex-col gap-5' variants={containerVariants}>
                <motion.div className='grid grid-cols-1 md:grid-cols-2 gap-5' variants={childVariants}>
                  <motion.div className="relative" variants={childVariants}>
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8b5a2b]">
                      <FaUser />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Họ tên"
                      className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 rounded outline-none border border-[#c9b18c] focus:border-[#8b5a2b] focus:bg-white transition-all duration-300 focus:ring-1 focus:ring-[#8b5a2b]"
                      required
                      minLength={2}
                      maxLength={50}
                    />
                  </motion.div>

                  <motion.div className="relative" variants={childVariants}>
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8b5a2b]">
                      <FaEnvelope />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder='Email'
                      className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 rounded outline-none border border-[#c9b18c] focus:border-[#8b5a2b] focus:bg-white transition-all duration-300 focus:ring-1 focus:ring-[#8b5a2b]"
                      required
                      pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                      title="Vui lòng nhập đúng định dạng email"
                    />
                  </motion.div>
                </motion.div>

                <motion.div className="relative" variants={childVariants}>
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8b5a2b]">
                    <FaPhone />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder='Số điện thoại'
                    className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 rounded outline-none border border-[#c9b18c] focus:border-[#8b5a2b] focus:bg-white transition-all duration-300 focus:ring-1 focus:ring-[#8b5a2b]"
                    required
                    pattern="[0-9]{10,11}"
                    title="Vui lòng nhập số điện thoại từ 10-11 chữ số"
                  />
                </motion.div>

                <motion.div className="relative" variants={childVariants}>
                  <div className="absolute left-3 top-4 text-[#8b5a2b]">
                    <FaComment />
                  </div>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder='Lời nhắn...'
                    rows={5}
                    className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 rounded outline-none border border-[#c9b18c] focus:border-[#8b5a2b] focus:bg-white transition-all duration-300 focus:ring-1 focus:ring-[#8b5a2b]"
                    required
                    minLength={10}
                    maxLength={500}
                  ></textarea>
                </motion.div>

                {/* Feedback message */}
                {formFeedback && (
                  <motion.div
                    className={`text-center p-4 rounded ${formFeedback.type === 'success' ? 'bg-[#8b5a2b]/20 text-[#8b5a2b] font-medium' : 'bg-red-600/20 text-red-800 font-medium'}`}
                    variants={childVariants}
                  >
                    {formFeedback.message}
                  </motion.div>
                )}

                <motion.div className='flex justify-center mt-2' variants={childVariants}>
                  <button
                    type="submit"
                    disabled={isSubmitting || !formState.name || !formState.email || !formState.phone || !formState.message}
                    className={`inline-block px-8 py-3 text-[#8b5a2b] font-medium rounded hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${(isSubmitting || !formState.name || !formState.email || !formState.phone || !formState.message) ? 'opacity-70 cursor-not-allowed' : ''}`}
                    style={{
                      border: "2px solid transparent",
                      backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
                      backgroundOrigin: "border-box",
                      backgroundClip: "padding-box, border-box",
                      borderRadius: "0.5rem", // Tương đương rounded-lg
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <div
                          className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"
                        ></div>
                        <span>Đang gửi...</span>
                      </>
                    ) : (
                      <>
                        <span>Gửi thông tin</span>
                        <FaArrowRight />
                      </>
                    )}
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;