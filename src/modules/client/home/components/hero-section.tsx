import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function HeroSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  })

  // Animation variants for the content
  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "tween",
        duration: 0.9,
        ease: "easeOut",
        staggerChildren: 0.18,
      },
    },
  }

  // Only include animatable properties in Variants
  const h1Variants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      filter: "blur(4px)",
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        type: "tween",
        duration: 1.1,
        ease: "easeOut",
      },
    },
  }

  const pVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
      filter: "blur(6px)",
      scale: 0.97,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        type: "tween",
        duration: 1.2,
        ease: "easeOut",
      },
    },
  }

  return (
    <section
      className="relative w-full h-[320px] md:h-[380px] lg:h-[420px] overflow-hidden"
      ref={ref}
    >
      {/* Background Image */}
      <Image
        src="/image/hero-section.jpg"
        alt="Nền gỗ ván ép chất lượng cao"
        fill
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
        className="z-0"
      />

      {/* Overlay for text content */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />

      {/* Content Area */}
      <motion.div
        className="relative z-20 flex items-center h-full px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="max-w-xl text-white space-y-6 md:space-y-8">
          <motion.h1
            className="text-2xl sm:text-4xl uppercase font-inter text-center mb-8"
            style={{
                fontFamily: "'Inter', sans-serif",
                background: "linear-gradient(135deg, #e6cfa1 0%, #d2b48c 50%, #b08c5a 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                display: "inline-block",
                textShadow: "rgba(125, 75, 40, 0.08) 0px 0px 2px",
                fontWeight: 500,
                letterSpacing: "0.7px",
            }}
          >
            Ván Ép Cho Mọi Công Trình
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg font-inter text-center mb-6 text-gray-100"
            style={{
                fontFamily: "'Inter', sans-serif",
                color: "#f3e9d7",
                display: "inline-block",
                fontWeight: 400,
                letterSpacing: "0.5px",
            }}
          >
            Khám phá bộ sưu tập{" "}
            <span className="font-bold">ván ép</span> và{" "}
            <span className="font-bold">gỗ công nghiệp</span> đa dạng, đáp ứng mọi yêu cầu khắt khe nhất về độ bền, thẩm mỹ và hiệu quả kinh tế.
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}
