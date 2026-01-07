"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

interface Project {
    title: string;
    category: string;
    desc: string;
    tech: string[];
    color: string;
    span: string; // col-span class
}

interface BentoGridProps {
    projects: Project[];
}

export function BentoGrid({ projects }: BentoGridProps) {
    return (
        <section id="work" className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex flex-col mb-16 space-y-4">
                <h2 className="text-4xl font-bold text-white md:text-5xl font-sans">
                    Selected <span className="text-electric-blue">Work</span>
                </h2>
                <p className="max-w-xl text-gray-400">
                    A collection of projects showcasing technical depth and design precision.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 auto-rows-[350px]">
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-colors ${project.span}`}
                    >
                        {/* Background Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                        {/* Content */}
                        <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                            <div className="flex justify-between items-start">
                                <div className="px-3 py-1 text-xs font-semibold text-white uppercase rounded-full bg-white/10 backdrop-blur-md">
                                    {project.category}
                                </div>
                                <div className="p-2 transition-transform transform rounded-full bg-white/10 group-hover:bg-white/20 group-hover:rotate-45">
                                    <ArrowUpRight className="w-5 h-5 text-white" />
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-2 text-3xl font-bold text-white group-hover:translate-x-1 transition-transform">{project.title}</h3>
                                <p className="mb-4 text-sm text-gray-300 group-hover:text-white transition-colors">{project.desc}</p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-2 py-1 text-xs text-blue-200 rounded md:text-xs bg-blue-900/30 border border-blue-500/30">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Image Placeholder Effect */}
                        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
