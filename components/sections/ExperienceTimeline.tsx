"use client";

import { motion } from "framer-motion";

interface Experience {
    year: string;
    title: string;
    org: string;
    desc: string;
}

interface ExperienceTimelineProps {
    experiences: Experience[];
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
    return (
        <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
            <h2 className="mb-16 text-4xl font-bold text-center text-white font-sans">
                Experience <span className="text-electric-blue">&</span> Education
            </h2>

            <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-0 w-0.5 h-full bg-gradient-to-b from-electric-blue via-purple-500 to-transparent md:left-1/2 md:-ml-px opacity-30" />

                <div className="space-y-12">
                    {experiences.map((exp, i) => {
                        const isEven = i % 2 === 0;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.5, delay: i * 0.2 }}
                                className={`flex flex-col md:flex-row items-center justify-between ${isEven ? "" : "md:flex-row-reverse"}`}
                            >
                                {/* Space for the other side */}
                                <div className="w-full md:w-5/12" />

                                {/* Node */}
                                <div className="absolute left-[-5px] md:left-1/2 w-4 h-4 rounded-full bg-electric-blue shadow-[0_0_10px_#0070f3] z-10 md:-ml-2 ring-4 ring-deep-navy" />

                                {/* Content Card */}
                                <div className="w-full pl-8 md:w-5/12 md:pl-0">
                                    <div className={`p-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-colors ${isEven ? "text-left" : "md:text-left text-left"}`}>
                                        <span className="inline-block px-3 py-1 mb-2 text-xs font-bold tracking-wider text-electric-blue uppercase rounded-full bg-electric-blue/10">
                                            {exp.year}
                                        </span>
                                        <h3 className="mb-1 text-xl font-bold text-white">{exp.title}</h3>
                                        <p className="mb-2 text-sm font-medium text-gray-400">{exp.org}</p>
                                        <p className="text-sm leading-relaxed text-gray-500">
                                            {exp.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
