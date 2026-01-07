"use client";

import { motion } from "framer-motion";

interface SkillsMarqueeProps {
    skills: string[];
}

export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
    const duplicatedSkills = [...skills, ...skills, ...skills];

    return (
        <section className="py-10 border-y border-white/5 bg-white/[0.02]">
            <div className="flex overflow-hidden">
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                    className="flex gap-10 pr-10 whitespace-nowrap"
                >
                    {duplicatedSkills.map((skill, i) => (
                        <div key={i} className="flex items-center gap-2 text-2xl font-bold text-gray-500/50 uppercase select-none md:text-4xl hover:text-electric-blue/50 transition-colors">
                            {skill}
                            <span className="text-electric-blue/30 mx-4">•</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
