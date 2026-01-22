"use client";

import { motion } from "framer-motion";

const skillsData = [
    {
        category: "Languages",
        items: ["TypeScript", "JavaScript", "Python", "PHP", "C#", "SQL"]
    },
    {
        category: "Web & Frontend",
        items: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"]
    },
    {
        category: "Backend & Cloud",
        items: ["Node.js", "Laravel", "PostgreSQL", "AWS", "Docker", "Firebase"]
    },
    {
        category: "Tools & DevOps",
        items: ["Git", "GitHub Actions", "Vercel", "Linux", "Webpack", "Vite"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 md:py-32 bg-gray-50">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tighter text-black">
                        TECHNICAL STACK
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {skillsData.map((skillGroup, index) => (
                            <motion.div
                                key={skillGroup.category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="space-y-6"
                            >
                                <h3 className="text-sm font-bold tracking-widest uppercase text-gray-500 border-b border-gray-200 pb-2">
                                    {skillGroup.category}
                                </h3>
                                <ul className="space-y-3">
                                    {skillGroup.items.map((item) => (
                                        <li key={item} className="text-lg text-black font-light hover:text-gray-600 transition-colors cursor-default">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
