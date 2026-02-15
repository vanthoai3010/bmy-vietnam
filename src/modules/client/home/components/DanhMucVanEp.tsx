"use client";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import React from "react";
import Image from "next/image";

export default function WoodProductCategories() {
    // Chỉ giữ lại 3 danh mục đầu tiên
    const categories = [
        {
            id: 1,
            name: "Ván Ép Công Nghiệp",
            icon: "/image/icon/1.png",
            description: "Chất lượng cao, độ bền vượt trội",
            link: "#",
        },
        {
            id: 2,
            name: "Ván MDF Premium",
            icon: "/image/icon/2.png",
            description: "Bề mặt mịn màng, nội thất cao cấp",
            link: "#",
        },
        {
            id: 3,
            name: "Ván OSB Chống Ẩm",
            icon: "/image/icon/3.png",
            description: "Khả năng chống ẩm tuyệt vời",
            link: "#",
        },
    ];

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const containerVariants = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.13,
            },
        },
    };

    const slideVariants: Variants = {
        hidden: { opacity: 0, y: 32 },
        show: (i: number) => ({
            opacity: 1,
            y: 0,
            transition: {
                type: "tween",
                duration: 0.6,
                delay: i * 0.07,
                ease: [0.4, 0.01, 0.2, 1],
            },
        }),
    };

    const iconVariants: Variants = {
        hidden: { opacity: 0, scale: 0.8, y: 10 },
        show: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "tween",
                duration: 0.6,
                ease: [0.4, 0.01, 0.2, 1],
            },
        },
    };

    const headerVariants: Variants = {
        hidden: { opacity: 0, y: -40, scale: 0.95, filter: "blur(6px)" },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                type: "tween",
                duration: 0.7,
                ease: [0.4, 0.01, 0.2, 1],
            },
        },
    };

    return (
        <section
            ref={ref}
            className="relative w-full py-10 sm:py-14 md:py-16 bg-gradient-to-br from-[#f8f5f0] to-[#ece6db] overflow-hidden"
        >
            <div className="px-2 sm:px-4 md:px-6 lg:px-8">
                {/* Header */}
                <AnimatePresence>
                    {inView && (
                        <motion.div
                            className="text-center mb-8 sm:mb-10 md:mb-12"
                            initial="hidden"
                            animate="show"
                            exit="hidden"
                            variants={headerVariants}
                        >
                            <motion.h2
                                className="text-xl sm:text-3xl md:text-4xl uppercase font-inter text-center mb-6 sm:mb-8"
                                style={{
                                    fontWeight: 500,
                                    letterSpacing: "0.7px",
                                    display: "inline-block",
                                }}
                            >
                                <span
                                    style={{
                                        background: "linear-gradient(90deg, #b08c5a 0%, #d2b48c 60%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                        display: "inline-block",
                                    }}
                                >
                                    DANH MỤC
                                </span>{" "}
                                <span
                                    style={{
                                        background: "linear-gradient(90deg, #7a8b8c 0%, #0e3f46 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        color: "transparent",
                                        display: "inline-block",
                                    }}
                                >
                                    SẢN PHẨM
                                </span>
                            </motion.h2>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Danh mục - canh giữa */}
                <div className="flex justify-center">
                    <AnimatePresence>
                        {inView && (
                            <motion.div
                                className="flex flex-row gap-6 sm:gap-10 md:gap-14 justify-center items-center w-full"
                                initial="hidden"
                                animate="show"
                                exit="hidden"
                                variants={containerVariants}
                            >
                                {categories.map((category, i) => (
                                    <motion.div
                                        key={category.id}
                                        custom={i}
                                        variants={slideVariants}
                                        initial="hidden"
                                        animate="show"
                                        exit="hidden"
                                    >
                                        <Link
                                            href={category.link}
                                            className="flex-shrink-0 w-32 sm:w-40 md:w-48 flex flex-col items-center text-center group mx-auto"
                                        >
                                            <motion.div
                                                className="relative w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 rounded-full bg-white border-2 flex items-center justify-center mb-3 sm:mb-4 shadow-md"
                                                style={{
                                                    border: '1px solid transparent',
                                                    backgroundImage: 'linear-gradient(white, white), linear-gradient(to right, #CA9E21, #0A6486)',
                                                    backgroundOrigin: 'border-box',
                                                    backgroundClip: 'content-box, border-box'
                                                }}
                                                transition={{
                                                    type: "tween",
                                                    duration: 0.3,
                                                }}
                                            >
                                                <motion.div
                                                    variants={iconVariants}
                                                    initial="hidden"
                                                    animate="show"
                                                    exit="hidden"
                                                    className="w-full h-full flex items-center justify-center"
                                                >
                                                    <Image
                                                        src={category.icon}
                                                        alt={category.name}
                                                        width={96}
                                                        height={96}
                                                        className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full object-contain transition-transform duration-300"
                                                        style={{
                                                            width: "100%",
                                                            height: "100%",
                                                        }}
                                                        loading="lazy"
                                                    />
                                                </motion.div>
                                                <div className="absolute inset-0 rounded-full bg-amber-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                                            </motion.div>
                                            <motion.h3
                                                className="text-sm sm:text-base md:text-lg text-gray-800 font-medium max-w-4xl group-hover:text-amber-700 transition-colors duration-300"
                                                initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                                transition={{
                                                    type: "tween",
                                                    duration: 0.6,
                                                    delay: 0.2 + i * 0.07,
                                                    ease: [0.4, 0.01, 0.2, 1],
                                                }}
                                            >
                                                {category.name}
                                            </motion.h3>
                                        </Link>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {!inView && (
                    <div className="h-32 sm:h-40 md:h-48 flex items-center justify-center">
                        {/* Skeleton loading hoặc placeholder */}
                    </div>
                )}
            </div>
        </section>
    );
}
