"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';

const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "https://www.facebook.com/donnlesimbajon" },
    { name: "GitHub", icon: Github, url: "https://github.com/donnelsimbajon-design" },
    { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/unblankpage2/" },
    { name: "LinkedIn", icon: Linkedin, url: "#" },
];

export default function Footer() {
    const form = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    const sendEmail = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.current) return;

        setIsSubmitting(true);
        setStatus('idle');
        setErrorMessage('');

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setStatus('error');
            setErrorMessage('Email configuration is missing. Please contact the administrator.');
            setIsSubmitting(false);
            return;
        }

        try {
            await emailjs.sendForm(
                serviceId,
                templateId,
                form.current,
                publicKey
            );
            setStatus('success');
            form.current.reset();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
            console.error('FAILED...', errorMessage);
            setStatus('error');
            setErrorMessage('Failed to send message. Please try again later.');
        } finally {
            setIsSubmitting(false);

            // Reset success status after 3 seconds
            setTimeout(() => {
                if (status === 'success') {
                    setStatus('idle');
                }
            }, 5000);
        }
    };

    return (
        <footer id="contact" className="py-24 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-4xl font-bold tracking-tighter mb-8 text-black">
                            GET IN TOUCH
                        </h2>
                        <p className="text-xl text-gray-500 max-w-lg mb-8">
                            Available for freelance opportunities and innovative collaborations.
                        </p>
                        <a
                            href="mailto:donnelsimbajon@gmail.com"
                            className="text-2xl font-medium text-black underline underline-offset-4 decoration-1 hover:text-gray-600 transition-colors block mb-12"
                        >
                            donnelsimbajon@gmail.com
                        </a>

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

                    {/* Contact Form */}
                    <div className="bg-gray-50 p-8 md:p-12 rounded-2xl">
                        <h3 className="text-2xl font-bold mb-8 text-black">Message Us</h3>
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <input
                                type="hidden"
                                name="time"
                                value={new Date().toLocaleString()}
                            />
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-black transition-colors"
                                    placeholder="Enter your name"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    required
                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-black transition-colors"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-500 mb-2 uppercase tracking-wider">Message</label>
                                <textarea
                                    name="message"
                                    id="message"
                                    required
                                    rows={4}
                                    className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-black transition-colors resize-none"
                                    placeholder="Tell us about your project"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 ${isSubmitting
                                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                        : status === 'success'
                                            ? 'bg-green-600 text-white hover:bg-green-700'
                                            : 'bg-black text-white hover:bg-gray-800'
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        Sending...
                                        <Loader2 size={18} className="animate-spin" />
                                    </>
                                ) : status === 'success' ? (
                                    <>
                                        Message Sent
                                        <CheckCircle2 size={18} />
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <Send size={18} />
                                    </>
                                )}
                            </button>

                            {status === 'error' && (
                                <div className="flex items-center gap-2 text-red-500 text-sm mt-2">
                                    <AlertCircle size={16} />
                                    <p>{errorMessage}</p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Donnel L. Simbajon. All rights reserved.</p>
                    <div className="mt-4 md:mt-0 space-x-6">
                        <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
