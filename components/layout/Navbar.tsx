"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-6 py-4"
        >
            <div className="flex items-center justify-between w-full max-w-6xl px-6 py-3 border rounded-full glass border-white/10 shadow-lg shadow-deep-navy/50">

                <Link href="/" className="flex items-center gap-2 group">
                    <div className="p-2 transition-colors rounded-full bg-white/5 group-hover:bg-electric-blue/20">
                        <Code2 className="w-5 h-5 text-electric-blue" />
                    </div>
                    <span className="text-sm font-bold tracking-wide text-white uppercase font-montserrat">
                        JOHN <span className="text-electric-blue">DOE</span>
                    </span>
                </Link>

                <div className="hidden gap-6 md:flex">
                    <Link href="/" className="text-sm font-medium text-gray-400 transition-colors hover:text-white">CS</Link>
                    <Link href="/law" className="text-sm font-medium text-gray-400 transition-colors hover:text-white">Law</Link>
                    <Link href="/business" className="text-sm font-medium text-gray-400 transition-colors hover:text-white">Business</Link>

                    <div className="w-px h-4 bg-white/10 mx-2" />

                    {["Work", "About", "Services"].map((item) => (
                        <Link
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-sm font-medium text-gray-400 transition-colors hover:text-white"
                        >
                            {item}
                        </Link>
                    ))}
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2 text-sm font-bold text-white transition-all rounded-full shadow-lg bg-electric-blue hover:bg-blue-600 shadow-electric-blue/25 hover:shadow-electric-blue/40"
                >
                    Hire Me
                </motion.button>
            </div>
        </motion.nav>
    );
}
