"use client";

import { motion } from "framer-motion";

export default function Profile() {
    return (
        <section id="about" className="py-24 md:py-32 bg-white">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
                >
                    {/* Image Column */}
                    <div className="relative aspect-[3/4] md:aspect-square bg-gray-100 rounded-sm overflow-hidden border border-gray-100 group">
                        <img
                            src="/images/profile.jpg"
                            alt="Donnel L. Simbajon"
                            className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                        />
                    </div>

                    {/* Content Column */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-sm font-bold tracking-widest uppercase mb-6 text-gray-900 border-b border-gray-200 pb-2 inline-block">
                                About Donnel
                            </h2>
                            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    I am <strong className="text-black font-semibold">Donnel L. Simbajon</strong>, a Senior Fullstack Developer with a passion for building scalable, robust, and aesthetically refined web applications. With years of experience traversing the landscape of backend architecture and frontend interactivity, I bridge the gap between complex logic and intuitive design.
                                </p>
                                <p>
                                    My philosophy centers on <strong>minimalism and efficiency</strong>. I believe that code should be as clean as the user interface it powers. Whether orchestrating microservices or fine-tuning micro-interactions, my goal is always to deliver products that feel effortless and performant.
                                </p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold tracking-widest uppercase mb-6 text-gray-900 border-b border-gray-200 pb-2 inline-block">
                                Work & Experience
                            </h3>
                            <ul className="space-y-4 text-gray-600">
                                <li className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                                    <span>Senior Developer / Tech Lead</span>
                                    <span className="text-sm text-gray-400">2023 — Present</span>
                                </li>
                                <li className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                                    <span>Fullstack Engineer</span>
                                    <span className="text-sm text-gray-400">2020 — 2023</span>
                                </li>
                                <li className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                                    <span>Freelance Web Architect</span>
                                    <span className="text-sm text-gray-400">2018 — 2020</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
