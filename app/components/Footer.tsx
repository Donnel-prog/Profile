"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram } from "lucide-react";

const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/donnlesimbajon" },
    { name: "GitHub", icon: Github, url: "https://github.com/donnelsimbajon-design" },
    { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/unblankpage2/" },
    { name: "LinkedIn", icon: Linkedin, url: "#" },
];

export default function Footer() {
    return (
        <footer id="contact" className="py-24 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="mb-12 md:mb-0">
                        <h2 className="text-4xl font-bold tracking-tighter mb-8 text-black">
                            GET IN TOUCH
                        </h2>
                        <p className="text-xl text-gray-500 max-w-lg mb-8">
                            Available for freelance opportunities and innovative collaborations.
                        </p>
                        <a
                            href="mailto:donnel@example.com"
                            className="text-2xl font-medium text-black underline underline-offset-4 decoration-1 hover:text-gray-600 transition-colors"
                        >
                            donnelsimbajon@gmail.com
                        </a>
                    </div>

                    <div className="flex gap-6">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 bg-gray-50 rounded-full hover:bg-black hover:text-white transition-all duration-300"
                                aria-label={social.name}
                            >
                                <social.icon size={20} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-24 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Donnel L. Simbajon. All rights reserved.</p>
                    <div className="mt-4 md:mt-0 space-x-6">
                        <a href="#" className="hover:text-black">Privacy Policy</a>
                        <a href="#" className="hover:text-black">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
