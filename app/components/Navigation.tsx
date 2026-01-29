"use client";

import { Link } from "react-scroll";
import { useState, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Frameworks", to: "frameworks" },
    { name: "College Project", to: "works" }, // Mapping "College Project" to Selected Works section
    { name: "Journey", to: "journey" },
    { name: "Contacts", to: "contact" },


];

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-white/90 backdrop-blur-md border-gray-200 py-4"
                    : "bg-white border-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 md:px-12 lg:px-24 flex justify-between items-center">
                <Link
                    to="home"
                    smooth={true}
                    duration={500}
                    className="flex items-center gap-3 text-lg font-bold tracking-tighter cursor-pointer hover:opacity-70 transition-opacity"
                >
                    <img
                        src="/images/profile_hero.png"
                        alt="Profile"
                        className="w-10 h-10 rounded-full object-cover transition-all duration-300"
                    />
                    DONNEL L. SIMBAJON
                </Link>
                <div className="hidden md:flex space-x-12">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            to={item.to}
                            spy={true}
                            smooth={true}
                            offset={-80}
                            duration={500}
                            className="text-xs font-medium text-gray-500 hover:text-black transition-colors cursor-pointer uppercase tracking-[0.2em]"
                            activeClass="text-black"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
                {/* Mobile menu toggle could go here */}
            </div>
        </nav>
    );
}
