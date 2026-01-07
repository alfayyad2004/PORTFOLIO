"use client";

import { motion } from "framer-motion";

export function MeshGradientBackground() {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-deep-navy">
            <div className="absolute inset-0 mesh-gradient opacity-60" />
            <div className="absolute -top-[20%] -left-[10%] w-[70vh] h-[70vh] rounded-full bg-electric-blue/20 blur-[120px]" />
            <div className="absolute top-[40%] -right-[10%] w-[60vh] h-[60vh] rounded-full bg-purple-500/10 blur-[120px]" />
            <div className="absolute -bottom-[20%] left-[20%] w-[50vh] h-[50vh] rounded-full bg-blue-400/10 blur-[100px]" />

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        </div>
    );
}
