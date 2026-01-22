"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const words = ["Welcome", "to", "Donnel", "Simbajon's", "Portfolio"];

export default function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                    className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
                >
                    <div className="overflow-hidden flex space-x-2 md:space-x-4">
                        {words.map((word, index) => (
                            <motion.span
                                key={index}
                                initial={{ y: 100, rotateX: 90, opacity: 0 }}
                                animate={{ y: 0, rotateX: 0, opacity: 1 }}
                                transition={{
                                    duration: 0.8,
                                    ease: [0.22, 1, 0.36, 1],
                                    delay: index * 0.1,
                                }}
                                className="text-xl md:text-4xl font-light tracking-wider inline-block origin-bottom"
                                style={{ perspective: "1000px" }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </div>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "200px" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="h-[1px] bg-white mt-8"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
