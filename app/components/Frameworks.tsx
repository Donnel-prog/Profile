"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";

const frameworks = [
    {
        name: "Laravel",
        category: "Backend Framework",
        description: "Elegant syntax for complex web applications.",
        project: "E-Commerce Platform",
        image: "/images/project_ecommerce.png",
        projectDetails: "A scalable multi-vendor marketplace designed to handle thousands of concurrent users. Leveraged Laravel's robust queue system for asynchronous order processing and Redis for high-performance caching. The architecture ensures 99.9% uptime during peak sales events."
    },
    {
        name: "React",
        category: "Frontend Library",
        description: "Component-based architecture for dynamic UIs.",
        project: "Dashboard Analytics",
        image: "/images/project_dashboard.png",
        projectDetails: "Real-time analytics dashboard for enterprise data visualization. Utilized React's virtual DOM for efficient updates and context API for global state management. Features include interactive charts, live data streams via WebSockets, and a customizable widget system."
    },
    {
        name: "Next.js",
        category: "React Framework",
        description: "Server-side rendering and static generation.",
        project: "Corporate Portfolio",
        image: "/images/project_corporate.png",
        projectDetails: "A high-performance corporate website built with Next.js App Router. Implemented Incremental Static Regeneration (ISR) to deliver instant page loads while keeping content fresh. Achieved a perfect 100 Lighthouse score for performance and SEO."
    },
    {
        name: "Django",
        category: "Python Framework",
        description: "High-level framework for rapid development.",
        project: "Content Management System",
        image: "/images/project_dashboard.png",
        projectDetails: "A headless CMS designed for media-heavy publications. Django's ORM was used for complex relationship modeling, while the REST Framework provided API endpoints for multiple frontend consumers. Includes automated image processing and tiered user permission levels."
    },
    {
        name: ".NET",
        category: "Enterprise Framework",
        description: "Robust ecosystem for scalable enterprise solutions.",
        project: "Banking Portal",
        image: "/images/project_dashboard.png",
        projectDetails: "Secure banking portal for institutional clients. Built on .NET Core for cross-platform performance. Implemented microservices architecture with Docker containers, ensuring strict security compliance and seamless integration with legacy banking systems."
    },
    {
        name: "Angular",
        category: "Frontend Framework",
        description: "Platform for building mobile and desktop web apps.",
        project: "Inventory Management",
        image: "/images/project_ecommerce.png",
        projectDetails: "Comprehensive inventory tracking system for logistics companies. Angular's two-way data binding and dependency injection streamlined the development of complex forms and real-time stock updates. Fully PWA-compliant for offline warehouse usage."
    },
    {
        name: "Flask",
        category: "Microframework",
        description: "Lightweight WSGI web application framework.",
        project: "API Microservices",
        image: "/images/project_corporate.png",
        projectDetails: "A suite of lightweight microservices for image recognition and data processing. Flask's minimalist approach allowed for rapid deployment of specific functional units, orchestrated via Kubernetes for auto-scaling based on request load."
    }
];

export default function Frameworks() {
    const [selectedProject, setSelectedProject] = useState<typeof frameworks[0] | null>(null);

    return (
        <section id="frameworks" className="py-24 md:py-32 bg-gray-50 relative">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-16 tracking-tighter text-black">
                        FRAMEWORKS & TOOLS
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {frameworks.map((fw, index) => (
                            <motion.div
                                key={fw.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="bg-white p-8 border border-gray-100 hover:border-black/20 transition-all duration-300 flex flex-col justify-between min-h-[320px] group"
                            >
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4 block">
                                        {fw.category}
                                    </span>
                                    <h3 className="text-2xl font-bold mb-4 text-black">{fw.name}</h3>
                                    <p className="text-gray-600 mb-8 leading-relaxed font-light">
                                        {fw.description}
                                    </p>
                                </div>
                                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                                    <div className="flex-1">
                                        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">
                                            Featured Project
                                        </p>
                                        <p className="text-sm font-medium text-black">
                                            {fw.project}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setSelectedProject(fw)}
                                        className="ml-4 p-2 rounded-full border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-all duration-300 group-hover:scale-110"
                                        aria-label="View Project"
                                    >
                                        <ArrowUpRight size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/40 backdrop-blur-sm"
                        onClick={() => setSelectedProject(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Header Image */}
                            <div className="relative h-64 w-full bg-gray-100">
                                <img
                                    src={selectedProject.image}
                                    alt={selectedProject.project}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
                                    {/* Optional overlay text if needed */}
                                </div>
                                <button
                                    onClick={() => setSelectedProject(null)}
                                    className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-black/50 backdrop-blur-md rounded-full text-white transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-8 md:p-10">
                                <div className="mb-6">
                                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">
                                        Project Case Study
                                    </span>
                                    <h3 className="text-3xl md:text-4xl font-bold text-black tracking-tight mb-4">
                                        {selectedProject.project}
                                    </h3>
                                    <div className="inline-block px-3 py-1 bg-gray-100 text-xs font-medium tracking-wide text-gray-600 rounded-sm">
                                        Built with {selectedProject.name}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <p className="text-gray-600 leading-relaxed font-light text-lg">
                                        {selectedProject.projectDetails}
                                    </p>
                                </div>

                                <div className="mt-10 pt-6 border-t border-gray-100">
                                    <button
                                        onClick={() => setSelectedProject(null)}
                                        className="text-sm font-bold uppercase tracking-widest text-black hover:opacity-60 transition-opacity"
                                    >
                                        Close Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
