import { MeshGradientBackground } from "@/components/ui/Background";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { BentoGrid } from "@/components/sections/BentoGrid";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Footer } from "@/components/layout/Footer";
import { portfolios } from "@/lib/portfolios";

export default function LawPortfolio() {
    const data = portfolios.law;

    return (
        <main
            className="min-h-screen text-white selection:bg-amber-500/30 overflow-hidden"
            style={{ "--primary": data.theme.primary } as React.CSSProperties}
        >
            <MeshGradientBackground />
            {/* Overriding Mesh Gradient colors for Law if needed, but for now reuse base */}
            <Navbar />

            <div className="relative z-10">
                <Hero data={data.hero} />
                <SkillsMarquee skills={data.skills} />
                <BentoGrid projects={data.projects} />
                <ExperienceTimeline experiences={data.experience} />
                <Footer />
            </div>
        </main>
    );
}
