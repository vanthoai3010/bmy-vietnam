import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Star, TrendingUp, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

function Badge({ badge }: { badge: { text: string, icon: any, color: string } }) {
  if (!badge) return null
  const Icon = badge.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "tween", duration: 0.4 }}
      className={`absolute top-4 left-4 z-10 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${badge.color} shadow-sm`}
    >
      <Icon className="w-3 h-3" />
      {badge.text}
    </motion.div>
  )
}

function ProductCard({ product, index, inView }: { product: any, index: number, inView: boolean }) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded shadow-lg bg-white flex flex-col border border-gray-100"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.08, duration: 0.55, type: "tween" }}
      style={{
        willChange: "opacity, transform",
        background: "white"
      }}
    >
      {/* Badge */}
      <Badge badge={product.badge} />

      {/* Product Image */}
      <motion.div
        className="relative w-full h-60 overflow-hidden z-10"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 0.18 + index * 0.08, duration: 0.5, type: "tween" }}
      >
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          width={400}
          height={300}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </motion.div>
      <div className="p-6 pb-0 z-10">
        <motion.div
          className="text-xl sm:text-xl uppercase font-bold text-center font-inter"
          style={{
            fontFamily: "'Inter', sans-serif",
            background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "transparent",
            display: "inline-block",
            letterSpacing: "0.7px",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.22 + index * 0.08, duration: 0.45, type: "tween" }}
        >
          {product.name}
        </motion.div>
      </div>
      <div className="p-6 pt-3 flex-1 z-10">
        <motion.div
          className="text-gray-800 leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.28 + index * 0.08, duration: 0.4, type: "tween" }}
        >
          {product.description}
        </motion.div>
      </div>
      <div className="p-6 pt-0 z-10">
        <Link href={product.link || "#"} passHref>
          <motion.button
            className="w-full border-2 text-gray-800 hover:text-amber-600 transition-all duration-300 bg-transparent rounded px-4 py-2 flex items-center justify-center font-medium"
            type="button"
            style={{
              border: "1px solid transparent",
              backgroundImage: "linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)",
              backgroundOrigin: "border-box",
              backgroundClip: "padding-box, border-box",
              borderRadius: "0.2rem", // Tương đương rounded-lg
            }}

            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.34 + index * 0.08, duration: 0.4, type: "tween" }}
            whileHover={{ scale: 1.03, boxShadow: "0 2px 8px 0 rgba(186, 140, 101, 0.10)" }}
          >
            Xem chi tiết
            <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}

export default function FeaturedPlywoodProducts() {
  const featuredProducts = [
    {
      id: 1,
      name: "Ván Ép Chống Nước Cao Cấp",
      description: "Độ bền vượt trội, chống ẩm tuyệt đối, lý tưởng cho ngoại thất và khu vực ẩm ướt.",
      image: "/image/product/1.png",
      badge: { text: "Bán Chạy", icon: TrendingUp, color: "bg-green-100 text-green-800" },
      link: "#",
    },
    {
      id: 2,
      name: "Ván MDF Phủ Melamine",
      description: "Bề mặt vân gỗ tự nhiên, chống trầy xước, dễ dàng vệ sinh, phù hợp nội thất hiện đại.",
      image: "/image/product/2.png",
      badge: { text: "Mới", icon: Sparkles, color: "bg-blue-100 text-blue-800" },
      link: "#",
    },
    {
      id: 3,
      name: "Ván OSB Siêu Bền",
      description: "Cấu trúc chắc chắn, chịu lực tốt, ứng dụng rộng rãi trong xây dựng và công nghiệp.",
      image: "/image/product/3.png",
      badge: null,
      link: "#",
    },
    {
      id: 4,
      name: "Ván Lạng Óc Chó Tự Nhiên",
      description: "Vẻ đẹp sang trọng của gỗ óc chó, mang lại không gian đẳng cấp và ấm cúng.",
      image: "/image/product/5.png",
      badge: { text: "Cao Cấp", icon: Star, color: "bg-purple-100 text-purple-800" },
      link: "#",
    },
    {
      id: 5,
      name: "Ván Plywood Phủ Phim",
      description: "Bề mặt nhẵn mịn, chống thấm, tái sử dụng nhiều lần, lý tưởng cho cốp pha xây dựng.",
      image: "/image/product/6.png",
      badge: null,
      link: "#",
    },
    {
      id: 6,
      name: "Ván HDF Chống Ẩm",
      description: "Mật độ cao, chống ẩm tốt, chịu lực nén cao, thích hợp cho sàn gỗ và cửa.",
      image: "/image/product/7.png",
      badge: { text: "Ưu Việt", icon: Sparkles, color: "bg-yellow-100 text-yellow-800" },
      link: "#",
    },
  ]

  // Intersection observer cho toàn bộ section
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  })

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-16 px-4"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={sectionInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, type: "tween" }}
      >
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={sectionInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.08, duration: 0.5, type: "tween" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-amber-100 text-blue-900 px-4 py-2 rounded-full text-sm font-medium mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.4, type: "tween" }}
          >
            <Star className="w-4 h-4" />
            Sản phẩm nổi bật
          </motion.div>
          <br />
          <motion.h2
            className="text-2xl sm:text-4xl uppercase font-inter text-center mb-8"
            style={{
              fontFamily: "'Inter', sans-serif",
              background: "linear-gradient(90deg, #d2b48c 0%, #b08c5a 40%, #0e3f46 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              display: "inline-block",
              letterSpacing: "0.7px",
            }}
            initial={{ opacity: 0, y: 18 }}
            animate={sectionInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.22, duration: 0.5, type: "tween" }}
          >
            Các Ván Ép Nổi Bật
          </motion.h2>
          {/* <div className="w-12 h-[2px] -mt-5 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm"></div> */}
        </motion.div>

        {/* Featured Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, idx) => {
            // Mỗi card sẽ có intersection observer riêng để hiệu ứng từng cái
            const { ref, inView } = useInView({
              triggerOnce: true,
              threshold: 0.15,
            })
            return (
              <div ref={ref} key={product.id}>
                <ProductCard product={product} index={idx} inView={inView && sectionInView} />
              </div>
            )
          })}
        </div>

       
      </motion.div>
    </section>
  )
}
