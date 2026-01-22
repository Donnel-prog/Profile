"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const journeyItems = [
    {
        title: "Team Collaboration",
        description: "Brainstorming and bonding with the dev team.",
        image: "/images/journey/journey_1.jpg",
        year: "2024"
    },
    {
        title: "New Horizons",
        description: "Exploring new perspectives and finding inspiration in nature.",
        image: "/images/journey/journey_2.jpg",
        year: "2023"
    },
    {
        title: "Community & Culture",
        description: "Engaging with local communities and sharing stories.",
        image: "/images/journey/journey_3.jpg",
        year: "2025"
    },
    {
        title: "Reflection",
        description: "Quiet moments to recharge and plan the next move.",
        image: "/images/journey/journey_4.jpg",
        year: "2024"
    },
    {
        title: "Mentorship",
        description: "Discussing ideas and solving problems together.",
        image: "/images/journey/journey_5.jpg",
        year: "2024"
    },
    {
        title: "Working as a Junior Developer",
        description: "First time taking a Job in the NET Industry.",
        image: "/images/journey/journey_7.jpg",
        year: "2023"
    },
    {
        title: "Events & Conferences",
        description: "Networking and learning at industry events.",
        image: "/images/journey/journey_6.jpg",
        year: "2023"

    },
    {
        title: "Working as a Junior Developer",
        description: "First time taking a Job in the NET Industry.",
        image: "/images/journey/journey_7.jpg",
        year: "2023"

    },
    {
        title: "Improve the self esteem",
        description: "Taking time to focus on personal growth and confidence.",
        image: "/images/journey/journey_8.jpg",
        year: "2023"

    },
];

export default function Journey() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0
        })
    };

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };

    const paginate = (newDirection: number) => {
        setDirection(newDirection);
        setCurrentIndex((prevIndex) => {
            let nextIndex = prevIndex + newDirection;
            if (nextIndex < 0) nextIndex = journeyItems.length - 1;
            if (nextIndex >= journeyItems.length) nextIndex = 0;
            return nextIndex;
        });
    };

    return (
        <section id="journey" className="py-24 md:py-32 bg-gray-50 border-t border-gray-100">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black mb-6">
                        JOURNEY
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl font-light">
                        Life beyond the code. A visual diary of collaboration, exploration, and growth.
                    </p>
                </motion.div>

                <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-gray-200 overflow-hidden rounded-sm group">
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={1}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = swipePower(offset.x, velocity.x);

                                if (swipe < -swipeConfidenceThreshold) {
                                    paginate(1);
                                } else if (swipe > swipeConfidenceThreshold) {
                                    paginate(-1);
                                }
                            }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <img
                                src={journeyItems[currentIndex].image}
                                alt={journeyItems[currentIndex].title}
                                className="w-full h-full object-cover grayscale contrast-125 brightness-90"
                            />
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                            {/* Content Overlay */}
                            <div className="absolute bottom-0 left-0 p-8 md:p-16 text-white w-full">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <div className="flex items-center gap-4 mb-2">
                                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">
                                            {journeyItems[currentIndex].year}
                                        </span>
                                        <div className="h-[1px] w-12 bg-white/30" />
                                    </div>
                                    <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                                        {journeyItems[currentIndex].title}
                                    </h3>
                                    <p className="text-gray-300 text-lg md:text-xl font-light max-w-xl">
                                        {journeyItems[currentIndex].description}
                                    </p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-10">
                        <button
                            onClick={() => paginate(-1)}
                            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all duration-300"
                        >
                            <ChevronLeft size={24} />
                        </button>
                    </div>
                    <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-10">
                        <button
                            onClick={() => paginate(1)}
                            className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-black transition-all duration-300"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Indicators */}
                    <div className="absolute bottom-8 right-8 md:right-16 z-10 flex gap-2">
                        {journeyItems.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setDirection(index > currentIndex ? 1 : -1);
                                    setCurrentIndex(index);
                                }}
                                className={`h-1 transition-all duration-300 ${index === currentIndex ? "w-8 bg-white" : "w-4 bg-white/30 hover:bg-white/50"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
