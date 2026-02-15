"use client"

import React, { useState } from "react"
import { motion, AnimatePresence, Variants } from "framer-motion"
import {
  CheckCircle,
  ArrowRight,
  Star,
  Plus,
  Minus,
} from "lucide-react"
import { FaTree, FaWarehouse, FaShieldAlt, FaTools } from "react-icons/fa"
import { useInView } from "react-intersection-observer"

// Các kiểu dữ liệu được chuyển sang file interface riêng để tổ chức tốt hơn
export interface IDescriptionItem {
  id: number
  content: string
}

export interface IPricingPlan {
  id: number
  title: string
  image: string
  box: string
  description: IDescriptionItem[]
  slug: string
  accentColor: string
  bgGradient: string
  icon: React.ReactNode
  popular?: boolean
}

interface PricingCardProps {
  plan: IPricingPlan
  isActive: boolean
  onClick: () => void
  index?: number
}

interface StatItem {
  number: string
  label: string
  icon: React.ReactNode
}

interface PricingSectionProps {
  plans?: IPricingPlan[] // Prop tùy chọn để truyền dữ liệu từ bên ngoài
  stats?: StatItem[] // Prop tùy chọn cho dữ liệu thống kê
  testimonial?: {
    quote: string
    author: string
    position: string
  }
}

// Card animation variants
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      type: "spring",
      stiffness: 300,
      damping: 30,
    },
  }),
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, isActive, onClick, index = 0 }) => {
  const [showMore, setShowMore] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  })

  // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
  const woodIconColor = "#8b5a2b"

  return (
    <motion.div
      ref={ref}
      className={`relative group cursor-pointer h-full ${isActive ? "z-20" : "z-10"}`}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Nhãn phổ biến */}
      <AnimatePresence>
        {plan.popular && inView && (
          <motion.div
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-30"
            initial={{ scale: 0, rotate: -12, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <div className="bg-gradient-to-r from-[#d2b48c] to-[#8b5a2b] text-white px-4 py-1 rounded text-sm font-bold shadow-lg flex items-center gap-1">
              <Star className="w-3 h-3" />
              Phổ biến
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Nền của thẻ */}
      <div
        className={`
          relative overflow-hidden rounded bg-gray-100 text-white
          transition-all duration-500 h-full flex flex-col
          ${isActive ? "shadow-xl shadow-[#b98c65]/10" : "shadow-md"}
        `}
        style={{
          border: '1px solid transparent',
          backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
          backgroundOrigin: 'border-box',
          backgroundClip: 'content-box, border-box'
        }}
      >
        {/* Nền gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br from-[#f8f5f0] to-[#f0e9e0] opacity-60`} />

        {/* Nội dung thẻ */}
        <div className="relative z-10 p-8 flex flex-col h-full">
          {/* Phần tiêu đề */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col justify-center min-h-[60px]">
              <h3
                className="text-xl font-medium uppercase whitespace-nowrap font-inter"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                  display: "inline-block",
                  letterSpacing: "0.7px",
                  fontWeight: 700,
                  textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                }}
              >
                {plan.title}
              </h3>
              <span className={`text-sm font-semibold px-3 py-1 rounded bg-[#f8f5f0] text-[#8b5a2b] mt-1`}>
                {plan.box}
              </span>
            </div>
          </div>

          {/* Danh sách tính năng */}
          <div className="flex-grow mb-6 min-h-[180px]">
            <AnimatePresence>
              {plan.description.slice(0, showMore ? plan.description.length : 3).map((item, idx) => (
                <motion.div
                  key={item.id}
                  className="flex items-start gap-3 mb-4 last:mb-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                >
                  <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 text-[#8b5a2b]`} />
                  <span className="text-gray-800 font-medium text-sm leading-relaxed">{item.content}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Nút xem thêm/thu gọn */}
          {plan.description.length > 3 && (
            <motion.button
              className="flex items-center justify-center gap-2 w-full py-3 mb-6 text-sm font-medium text-[#8b5a2b] hover:text-[#6a4a22] rounded hover:bg-[#f8f5f0] transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation()
                setShowMore(!showMore)
              }}
              whileTap={{ scale: 0.98 }}
              initial={false}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              {showMore ? (
                <>
                  <Minus className="w-4 h-4" />
                  Thu gọn
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Xem thêm ({plan.description.length - 3} tính năng)
                </>
              )}
            </motion.button>
          )}

          {/* Nút hành động chính */}
          <div className="rounded" style={{
            border: '1px solid transparent',
            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'content-box, border-box'
          }}>
            <motion.button
              className={`
                w-full py-3 px-6 rounded font-medium text-[#8b5a2b]
                bg-white
                hover:text-[#6a4a22]
                shadow-sm duration-300
                flex items-center justify-center gap-2
                group mt-auto
              `}
              whileTap={{ scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              initial={false}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.25 }}
            >
              Liên hệ ngay
              <motion.div animate={{ x: [0, 4, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const PricingSection: React.FC<PricingSectionProps> = ({
  plans: externalPlans,
  stats: externalStats,
  testimonial: externalTestimonial,
}) => {
  // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
  const primaryGradient = "from-[#d2b48c] via-[#a67c52] to-[#8b5a2b]"
  const accentGradient = "from-[#d2b48c] to-[#8b5a2b]"
  const borderGradient = "from-transparent via-[#b98c65] to-transparent"
  const woodIconColor = "#8b5a2b"

  // Dữ liệu mặc định cho các gói - có thể thay thế bằng dữ liệu từ bên ngoài
  const defaultPlans: IPricingPlan[] = [
    {
      id: 1,
      title: "VÁN ÉP THÔNG DỤNG",
      image: "/img/product/1.png",
      box: "Tiêu chuẩn",
      description: [
        {
          id: 1,
          content:
            "Ván ép gỗ thông thường với độ bền cao, phù hợp với nhiều mục đích sử dụng",
        },
        { id: 2, content: "Độ dày từ 3mm đến 25mm, đa dạng kích thước theo yêu cầu" },
        { id: 3, content: "Bề mặt nhẵn, dễ dàng xử lý và hoàn thiện" },
        { id: 4, content: "Chịu lực tốt, ít biến dạng khi thay đổi nhiệt độ và độ ẩm" },
        {
          id: 5,
          content:
            "Phù hợp cho nội thất, đồ gỗ, bao bì và các ứng dụng xây dựng thông thường",
        },
        { id: 6, content: "Giá thành hợp lý, tiết kiệm chi phí" },
      ],
      slug: "",
      accentColor: "text-[#8b5a2b]",
      bgGradient: "from-[#d2b48c]/10 via-[#a67c52]/5 to-[#8b5a2b]/10",
      icon: <FaTree size={24} color={woodIconColor} />,
    },
    {
      id: 2,
      title: "VÁN ÉP CHỐNG ẨM",
      image: "/img/product/2.png",
      box: "Cao cấp",
      description: [
        { id: 1, content: "Ván ép đặc biệt với khả năng chống ẩm vượt trội, phù hợp cho môi trường ẩm ướt" },
        {
          id: 2,
          content: "Xử lý bằng keo chống ẩm đặc biệt, đảm bảo độ bền trong điều kiện ẩm ướt",
        },
        {
          id: 3,
          content:
            "Khả năng chịu nước tốt, không bong tróc hay biến dạng khi tiếp xúc với độ ẩm cao",
        },
        { id: 4, content: "Độ dày từ 5mm đến 25mm, đa dạng kích thước" },
        { id: 5, content: "Phù hợp cho nhà tắm, nhà bếp, ngoại thất và các công trình ven biển" },
        { id: 6, content: "Tuổi thọ cao, giảm chi phí bảo trì và thay thế" },
      ],
      slug: "",
      accentColor: "text-[#8b5a2b]",
      bgGradient: "from-[#d2b48c]/10 via-[#a67c52]/5 to-[#8b5a2b]/10",
      icon: <FaShieldAlt size={24} color={woodIconColor} />,
      popular: true,
    },
    {
      id: 3,
      title: "VÁN ÉP CHỐNG CHÁY",
      image: "/img/product/3.png",
      box: "An toàn",
      description: [
        {
          id: 1,
          content:
            "Ván ép được xử lý đặc biệt với khả năng chống cháy, đáp ứng các tiêu chuẩn an toàn cháy nổ",
        },
        { id: 2, content: "Khả năng trì hoãn lửa, giảm thiểu khói và khí độc khi cháy" },
        { id: 3, content: "Đạt tiêu chuẩn chống cháy quốc tế, phù hợp cho các công trình yêu cầu an toàn cao" },
        { id: 4, content: "Độ dày từ 9mm đến 25mm, đa dạng kích thước theo yêu cầu" },
        {
          id: 5,
          content: "Lý tưởng cho trường học, bệnh viện, khách sạn và các công trình công cộng",
        },
        { id: 6, content: "Đảm bảo an toàn cho người sử dụng và tài sản" },
        { id: 7, content: "Tuân thủ các quy định về phòng cháy chữa cháy" },
      ],
      slug: "",
      accentColor: "text-[#8b5a2b]",
      bgGradient: "from-[#d2b48c]/10 via-[#a67c52]/5 to-[#8b5a2b]/10",
      icon: <FaTools size={24} color={woodIconColor} />,
    },
    {
      id: 4,
      title: "VÁN ÉP CÔNG NGHIỆP",
      image: "/img/product/4.png",
      box: "Chuyên dụng",
      description: [
        { id: 1, content: "Ván ép chất lượng cao dành cho các ứng dụng công nghiệp" },
        { id: 2, content: "Độ bền cơ học vượt trội, chịu lực tốt" },
        { id: 3, content: "Độ ổn định kích thước cao, ít co ngót và biến dạng" },
        {
          id: 4,
          content:
            "Phù hợp cho sàn container, thùng xe tải, pallet và các ứng dụng công nghiệp nặng",
        },
        { id: 5, content: "Khả năng chịu tải trọng lớn, tuổi thọ cao" },
        { id: 6, content: "Tiết kiệm chi phí dài hạn nhờ độ bền vượt trội" },
      ],
      slug: "",
      accentColor: "text-[#8b5a2b]",
      bgGradient: "from-[#d2b48c]/10 via-[#a67c52]/5 to-[#8b5a2b]/10",
      icon: <FaWarehouse size={24} color={woodIconColor} />,
    },
  ]

  // Dữ liệu mặc định cho thống kê
  const defaultStats: StatItem[] = [
    { number: "18+", label: "Năm kinh nghiệm", icon: <Star className="w-6 h-6 text-[#8b5a2b]" /> },
    { number: "1000+", label: "Khách hàng tin tưởng", icon: <FaTree className="w-6 h-6 text-[#8b5a2b]" /> },
    { number: "100%", label: "Chất lượng đảm bảo", icon: <FaShieldAlt className="w-6 h-6 text-[#8b5a2b]" /> },
  ]

  // Dữ liệu mặc định cho lời chứng thực
  const defaultTestimonial = {
    quote:
      "Sản phẩm ván ép của Plywood BMY có chất lượng vượt trội, độ bền cao và đáp ứng hoàn hảo nhu cầu của chúng tôi. Đội ngũ tư vấn chuyên nghiệp và dịch vụ khách hàng tuyệt vời!",
    author: "Anh Nguyễn Văn A",
    position: "Giám đốc Công ty Nội thất XYZ",
  }

  // Sử dụng dữ liệu từ bên ngoài nếu có, nếu không thì dùng dữ liệu mặc định
  const plans = externalPlans || defaultPlans
  const stats = externalStats || defaultStats
  const testimonial = externalTestimonial || defaultTestimonial

  const [activeCardId, setActiveCardId] = useState<number>(2)

  // Intersection observer cho toàn bộ section
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  })

  // Intersection observer cho phần tiêu đề
  const { ref: titleRef, inView: titleInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  // Intersection observer cho phần testimonial
  const { ref: testimonialRef, inView: testimonialInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  // Intersection observer cho hiệu ứng nền
  const { ref: bgRef, inView: bgInView } = useInView({
    triggerOnce: true,
    threshold: 0.05,
  })

  return (
    <section ref={sectionRef} className="relative py-24 overflow-hidden bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0]">
      {/* Bottom gold accent line */}
      <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r ${borderGradient}`}></div>

      {/* Hiệu ứng nền */}
      <div ref={bgRef} className="absolute inset-0">
        <AnimatePresence>
          {bgInView && (
            <>
              <motion.div
                className="absolute top-20 left-10 w-72 h-72 rounded bg-[#d2b48c]/20 blur-3xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2],
                }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, delay: 0.2 }}
              />
              <motion.div
                className="absolute top-40 right-20 w-96 h-96 rounded bg-[#8b5a2b]/20 blur-3xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.15, 0.25, 0.15],
                }}
                transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
              />
              <motion.div
                className="absolute bottom-20 left-1/3 w-80 h-80 rounded bg-[#a67c52]/20 blur-3xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.15, 0.25, 0.15],
                }}
                transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, delay: 0.6 }}
              />
            </>
          )}
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Phần tiêu đề */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="inline-flex mt-10 rounded" style={{
            border: '1px solid transparent',
            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
            backgroundOrigin: 'border-box',
            backgroundClip: 'content-box, border-box'
          }}>
            <motion.div
              className="inline-flex flex-col items-center gap-2 px-8 py-6 rounded bg-white w-full h-full"
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: [0.4, 0.0, 0.2, 1] }}
            >
              <span
                className="text-2xl sm:text-4xl uppercase font-inter text-center mb-2"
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
                Sản phẩm ván ép chất lượng cao
              </span>
              {/* <div className="w-12 h-[2px] mt-1 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm" /> */}
            </motion.div>
          </div>
          <motion.div
            className="flex justify-center mb-8"
            initial={{ width: 0 }}
            animate={titleInView ? { width: 120 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
          >
            <div className="h-1 bg-[#b98c65] rounded" />
          </motion.div>

          <motion.p
            className="text-xl text-gray-800 font-medium max-w-4xl text-center mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.4, 0.0, 0.2, 1] }}
          >
            Plywood BMY cung cấp đa dạng các loại ván ép gỗ chất lượng cao,
            <br />
            đáp ứng mọi nhu cầu từ nội thất cao cấp đến các ứng dụng công nghiệp
          </motion.p>
        </div>

        {/* Phần hiển thị các gói dịch vụ */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isActive={activeCardId === plan.id}
              onClick={() => setActiveCardId(plan.id)}
              index={index}
            />
          ))}
        </div>

        {/* Phần lời chứng thực */}
        <div ref={testimonialRef}>
          <AnimatePresence>
            {testimonialInView && (
              <motion.div
                className="relative rounded overflow-hidden"
                style={{
                  border: '1px solid transparent',
                  backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                  backgroundOrigin: 'border-box',
                  backgroundClip: 'content-box, border-box'
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0.0, 0.2, 1] }}
              >
                <div className="absolute inset-0 bg-white rounded m-[1px]" />

                <div className="relative z-10 p-12 text-gray-800 text-center">
                  <div className="flex justify-center mb-6">
                    <div className="rounded" style={{
                      border: '1px solid transparent',
                      backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box'
                    }}>
                      <div className="bg-white rounded p-3">
                        <Star className="w-8 h-8 text-[#b98c65]" />
                      </div>
                    </div>
                  </div>

                  <blockquote className="text-2xl font-medium italic mb-8 max-w-4xl mx-auto leading-relaxed text-gray-800">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center justify-center gap-4">
                    <div className="rounded" style={{
                      border: '1px solid transparent',
                      backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                      backgroundOrigin: 'border-box',
                      backgroundClip: 'content-box, border-box'
                    }}>
                      <div className="w-16 h-16 rounded bg-white flex items-center justify-center">
                        <FaTree className="w-8 h-8 text-[#8b5a2b]" />
                      </div>
                    </div>
                    <div className="text-left">
                      <div
                        className="text-lg font-inter"
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          background: "linear-gradient(to right,#b98c65, #2e5c1f)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                          color: "transparent",
                          display: "inline-block",
                          textShadow: "0px 0px 2px rgba(125, 75, 40, 0.2)",
                          fontWeight: 700,
                          letterSpacing: "0.7px"
                        }}
                      >
                        {testimonial.author}
                      </div>
                      <div className="text-gray-800 font-medium">{testimonial.position}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default PricingSection
