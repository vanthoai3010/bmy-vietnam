import Image from 'next/image';
import React from 'react'
import { FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface INews {
    id: number;
    title: string;
    image: string;
    createdAt: string;
}

interface INewsProps {
    news: INews;
    index: number;
    inView: boolean;
}

const NewsData: INews[] = [
    {
        id: 1,
        title: 'Tìm hiểu về xu hướng thiết kế nội thất gỗ bền vững năm 2024',
        image: "/image/product/1.png",
        createdAt: '17-04-2024'
    },
    {
        id: 2,
        title: 'Plywood BMY đạt chứng chỉ FSC cho dòng sản phẩm ván ép cao cấp',
        image: "/image/product/2.png",
        createdAt: '15-04-2024'
    },
    {
        id: 3,
        title: 'Các ứng dụng mới của ván ép chống ẩm trong kiến trúc hiện đại',
        image: "/image/product/5.png",
        createdAt: '10-04-2024'
    },
    {
        id: 4,
        title: 'Những lợi ích khi sử dụng ván ép gỗ trong nội thất gia đình',
        image: "/image/product/4.png",
        createdAt: '05-04-2024'
    },
    {
        id: 5,
        title: 'Plywood BMY mở rộng nhà máy sản xuất ván ép chống cháy tại miền Bắc',
        image: "/image/1.png",
        createdAt: '01-04-2024'
    },
]

export const NewsCard = ({ news, index, inView }: INewsProps) => {
    // Không dùng animation màu mè, chỉ hiệu ứng tinh tế khi cuộn tới
    return (
        <motion.div
            className="rounded h-full"
            style={{
                border: '1px solid transparent',
                backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                backgroundOrigin: 'border-box',
                backgroundClip: 'content-box, border-box'
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 + index * 0.08, duration: 0.55, type: "tween" }}
        >
            <div className="flex flex-col h-full bg-white rounded overflow-hidden transition-all duration-300 hover:shadow-lg">
                <a href={`/tin-tuc/van-ep-mdf-cao-cap-giai-phap-thiet-ke-noi-that-hien-dai`} className="block">
                    <div className="w-full h-60 relative overflow-hidden">
                        <Image
                            src={news.image}
                            alt={news.title}
                            fill
                            className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                            priority
                        />
                    </div>
                </a>
                <div className="p-5 flex flex-col flex-1">
                    <a href={`/tin-tuc/`} className="block">
                        <h3
                            className="text-xl font-medium mb-3 font-inter"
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
                            {news.title}
                        </h3>
                    </a>
                </div>
            </div>
        </motion.div>
    )
}

const NewsAboutUs = () => {
    // Định nghĩa gradient nhất quán với màu gỗ tinh tế, sang trọng
    const borderColor = "#c9b18c"

    // Intersection observer cho toàn bộ section
    const { ref: sectionRef, inView: sectionInView } = useInView({
        triggerOnce: true,
        threshold: 0.15,
    })

    return (
        <section className='py-16 bg-gradient-to-b from-[#f8f5f0] to-[#f0e9e0] relative' ref={sectionRef}>
            {/* Bottom gold accent line */}
            <div className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[${borderColor}]`}></div>

            <motion.div
                className='container max-w-6xl px-4 mx-auto'
                initial={{ opacity: 0, y: 40 }}
                animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, type: "tween" }}
            >
                {/* Tiêu đề */}
                <motion.div
                    className="mb-12 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.08, duration: 0.5, type: "tween" }}
                >
                    <motion.h2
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
                        initial={{ opacity: 0, y: 18 }}
                        animate={sectionInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.22, duration: 0.5, type: "tween" }}
                    >
                        Tin tức
                    </motion.h2>
                    {/* <div className="w-12 h-[2px] mt-1 mx-auto bg-gradient-to-r from-[#c8a97e] via-[#a67c52] to-[#7c5a3c] rounded-full shadow-sm" /> */}
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NewsData.slice(0, 3).map((news, idx) => {
                        // Mỗi card sẽ có intersection observer riêng để hiệu ứng từng cái
                        const { ref, inView } = useInView({
                            triggerOnce: true,
                            threshold: 0.15,
                        })
                        return (
                            <div ref={ref} key={news.id}>
                                <NewsCard news={news} index={idx} inView={inView && sectionInView} />
                            </div>
                        )
                    })}
                </div>

                {/* Nút xem tất cả */}
                <motion.div
                    className="mt-10 text-center"
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={sectionInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ delay: 0.35, duration: 0.5, type: "tween" }}
                >
                    <div
                        className=" rounded inline-block"
                        style={{
                            border: '1px solid transparent',
                            backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'content-box, border-box'
                        }}
                    >
                        <button
                            onClick={() => window.location.href = '/tin-tuc'}
                            className="px-6 py-3 bg-white text-[#8b5a2b] font-medium rounded hover:shadow-lg transition-all duration-300 flex items-center justify-center"
                        >
                            <span className="mr-2">Xem tất cả tin tức</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    )
}

export default NewsAboutUs