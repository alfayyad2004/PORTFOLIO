"use client";

import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="py-12 border-t border-white/5 bg-deep-navy">
            <div className="flex flex-col items-center justify-between gap-8 px-6 mx-auto max-w-7xl md:flex-row">
                <div className="flex flex-col items-center gap-2 md:items-start">
                    <span className="text-xl font-bold tracking-tight text-white font-montserrat">
                        CCS <span className="text-electric-blue">UWI</span>
                    </span>
                    <p className="text-sm text-gray-500">
                        Built by <a href="https://caribbeancodestudios.com" target="_blank" rel="noopener noreferrer" className="text-electric-blue hover:underline">CaribbeanCodeStudios</a>. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-6">
                    {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
                        <Link key={i} href="#" className="text-gray-500 transition-colors hover:text-white hover:scale-110">
                            <Icon className="w-5 h-5" />
                        </Link>
                    ))}
                </div>
            </div>
        </footer>
    );
}
