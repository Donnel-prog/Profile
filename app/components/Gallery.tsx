"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const projects = [
    {
        title: "University Portal",
        category: "College Project",
        year: "2023",
        description: "A comprehensive student management system handling enrollment, grades, and schedules.",
        image: "/images/project_university.png"
    },
    {
        name: "Note Letter", // Inconsistency in data naming (title vs name), I will standardize on title
        title: "Note Letter",
        category: "Web Application",
        year: "2024",
        description: "An anonymous letter writing platform with secure delivery and public feed.",
        image: "/images/project_noteletter.png"
    },
    {
        title: "Kaibigan Health",
        category: "Mobile App",
        year: "2025",
        description: "Community health tracking application for local government units.",
        image: "/images/project_health.png"
    },
    {
        title: "FinTech Dashboard",
        category: "Data Visualization",
        year: "2024",
        description: "Real-time financial analytics dashboard for enterprise clients.",
        image: "/images/project_dashboard.png"
    },
    {
        title: "Luxe Commerce",
        category: "E-Commerce",
        year: "2023",
        description: "Minimalist headless e-commerce frontend built with Next.js and Shopify.",
        image: "/images/project_ecommerce.png"
    }
];

export default function Gallery() {
    const scrollRef = useRef<HTMLDivElement>(null);

    return (
        <section id="works" className="py-24 md:py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 mb-12 flex justify-between items-end">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-black">
                    SELECTED WORKS
                </h2>
                {/* Scroll Indicator */}
                <div className="hidden md:block text-sm text-gray-400 font-medium tracking-widest uppercase animate-pulse">
                    Scroll →
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-8 px-6 md:px-12 lg:px-24 pb-12 snap-x snap-mandatory scrollbar-hide"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="min-w-[85vw] md:min-w-[500px] snap-center bg-white border border-gray-200 hover:border-black/50 transition-colors duration-500 group relative flex flex-col h-[550px]"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                        {/* Image Container */}
                        <div className="h-[300px] w-full overflow-hidden bg-gray-900 relative">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 grayscale brightness-75 contrast-125 group-hover:grayscale-0 group-hover:brightness-100 group-hover:contrast-100"
                            />
                            <div className="absolute inset-0 bg-black/10 transition-opacity duration-500" />
                        </div>

                        {/* Content */}
                        <div className="p-8 md:p-10 flex flex-col justify-between flex-grow bg-white">
                            <div>
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                                        {project.category}
                                    </span>
                                    <span className="text-xs font-mono text-gray-400">
                                        {project.year}
                                    </span>
                                </div>
                                <h3 className="text-3xl font-bold mb-4 text-black group-hover:underline underline-offset-4 decoration-1">
                                    {project.title}
                                </h3>
                                <p className="text-gray-500 leading-relaxed font-light">
                                    {project.description}
                                </p>
                            </div>

                            <div className="pt-6 mt-auto">
                                <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-black group-hover:translate-x-2 transition-transform duration-300">
                                    View Casestudy <span className="ml-2">→</span>
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
                {/* Spacer for right padding */}
                <div className="min-w-[6rem] md:min-w-[10rem] snap-center"></div>
            </div>
        </section>
    );
}
