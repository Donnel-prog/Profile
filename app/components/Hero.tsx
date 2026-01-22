"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col justify-center pt-20 relative overflow-hidden"
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="max-w-5xl"
                >
                    <h2 className="text-gray-400 font-medium tracking-[0.2em] mb-6 uppercase text-xs md:text-sm">
                        Senior Fullstack Developer
                    </h2>
                    <h1 className="text-7xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter leading-[0.9] mb-8 text-black">
                        FULLSTACK
                        <br />
                        ARCHITECT
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 max-w-xl leading-relaxed font-light tracking-wide">
                        Crafting minimal, high-performance digital experiences with precision and clarity.
                    </p>
                </motion.div>
            </div>

            {/* Background hint or subtle element can go here if needed, but keeping it clean white for now */}
        </section>
    );
}
