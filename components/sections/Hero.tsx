
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";

interface HeroProps {
    data: {
        badge: string;
        titlePrefix: string;
        titleHighlight: string;
        subtitle: string;
        role: string;
        name: string;
        image: string;
    }
}

export function Hero({ data }: HeroProps) {
    return (
        <section className="relative flex flex-col items-center justify-center min-h-screen pt-32 pb-20 overflow-hidden md:pt-40 md:flex-row md:justify-between px-6 max-w-7xl mx-auto gap-12">
            {/* Left Content */}
            <div className="flex flex-col items-start w-full max-w-2xl gap-8 z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="px-4 py-1.5 rounded-full glass text-xs font-semibold tracking-wider uppercase"
                    style={{ color: "var(--primary)" }}
                >
                    {data.badge}
                </motion.div>

                <div className="space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl font-black leading-tight tracking-tight text-white md:text-7xl font-sans"
                    >
                        {data.titlePrefix} <br />
                        <span
                            className="text-transparent bg-clip-text"
                            style={{ backgroundImage: `linear-gradient(to right, var(--primary), #a855f7)` }}
                        >
                            {data.titleHighlight}
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="max-w-xl text-lg text-gray-400 font-light"
                    >
                        {data.subtitle}
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-wrap gap-4"
                >
                    <button
                        className="flex items-center gap-2 px-8 py-3.5 font-bold text-white transition-all transform rounded-full shadow-lg hover:scale-105 group"
                        style={{ backgroundColor: "var(--primary)", boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
                    >
                        View Projects
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    <button className="flex items-center gap-2 px-8 py-3.5 font-bold text-white transition-all rounded-full glass hover:bg-white/10 hover:border-white/20">
                        <Download className="w-4 h-4" />
                        Resume
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="flex gap-6 pt-4"
                >
                    {[Github, Linkedin, Mail].map((Icon, i) => (
                        <a key={i} href="#" className="text-gray-500 transition-colors hover:text-white">
                            <Icon className="w-6 h-6" />
                        </a>
                    ))}
                </motion.div>
            </div>

            {/* Right Content: Glass Card */}
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative w-full max-w-md aspect-square md:w-[450px]"
            >
                <div
                    className="absolute inset-0 transform rotate-6 rounded-3xl blur-2xl opacity-20"
                    style={{ background: "var(--primary)" }}
                />

                <div className="relative h-full overflow-hidden transition-all border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl hover:border-white/20 group">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50" />

                    {/* Inner Content - Placeholder for Image */}
                    <div className="relative w-full h-full">
                        <Image
                            src={data.image}
                            alt={data.name}
                            fill
                            className="object-cover object-center"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-transparent to-transparent opacity-60" />

                        <div className="absolute bottom-0 left-0 right-0 p-6">
                            <div className="text-xl font-bold text-white">{data.name}</div>
                            <div className="text-sm" style={{ color: "var(--primary)" }}>{data.role}</div>
                        </div>
                    </div>

                    {/* Glowing Border specific */}
                    <div className="absolute inset-0 border-2 border-white/5 rounded-3xl" />
                </div>
            </motion.div>
        </section>
    );
}

