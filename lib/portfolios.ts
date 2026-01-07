import { Code2, Scale, TrendingUp, Cpu, Gavel, ChartBar } from "lucide-react";

export const portfolios = {
    cs: {
        theme: {
            primary: "#0070f3", // Electric Blue
            heroGradient: "from-blue-600 to-purple-400",
        },
        hero: {
            badge: "Available for Internship 2026",
            titlePrefix: "Building the",
            titleHighlight: "Future of CS",
            subtitle: "I architect scalable digital experiences with a focus on performance, aesthetics, and user-centric design. UWI Computer Science Candidate.",
            role: "Full Stack Developer",
            name: "John Doe",
            image: "/john-doe.png"
        },
        projects: [
            {
                title: "AI Legal Assistant",
                category: "Natural Language Processing",
                desc: "An AI-powered tool for Caribbean law students to summarize cases.",
                tech: ["Python", "FastAPI", "OpenAI"],
                color: "from-blue-600/20 to-indigo-600/20",
                span: "md:col-span-2",
            },
            {
                title: "Campus Market",
                category: "E-Commerce",
                desc: "A peer-to-peer marketplace for UWI textbooks and electronics.",
                tech: ["Next.js", "Supabase", "Stripe"],
                color: "from-emerald-600/20 to-teal-600/20",
                span: "md:col-span-1",
            },
            {
                title: "Course Scheduler",
                category: "Productivity",
                desc: "Automated schedule generator avoiding class clashes.",
                tech: ["Vue.js", "Firebase"],
                color: "from-orange-600/20 to-red-600/20",
                span: "md:col-span-1",
            },
            {
                title: "Caribbean Climate Data",
                category: "Data Viz",
                desc: "Visualizing regional weather patterns for research.",
                tech: ["D3.js", "React", "Node.js"],
                color: "from-purple-600/20 to-pink-600/20",
                span: "md:col-span-2",
            },
        ],
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python", "PostgreSQL", "AWS", "Git", "System Design"],
        experience: [
            {
                year: "2025 - Present",
                title: "Google Developer Student Clubs Lead",
                org: "UWI St. Augustine",
                desc: "Leading a community of 200+ students, organizing workshops on Cloud, AI, and Web Development.",
            },
            {
                year: "Summer 2024",
                title: "Software Engineering Intern",
                org: "CaribbeanCodeStudios",
                desc: "Developed full-stack web applications using Next.js and Supabase.",
            },
            {
                year: "2023 - 2024",
                title: "Junior Freelance Developer",
                org: "Upwork",
                desc: "Delivered 5+ custom websites for local businesses in Trinidad & Tobago.",
            },
        ]
    },
    law: {
        theme: {
            primary: "#f59e0b", // Amber 500
            heroGradient: "from-amber-500 to-orange-700",
        },
        hero: {
            badge: "LLB Candidate • First Class Honors",
            titlePrefix: "Advocating for",
            titleHighlight: "Justice & Equity",
            subtitle: "Dedicated to the intersection of Corporate Law and Human Rights in the Caribbean. Bridging the gap between statute and society.",
            role: "Legal Scholar",
            name: "Sarah Jenkins",
            image: "/sarah-jenkins.png"
        },
        projects: [
            {
                title: "Caribbean IP Database",
                category: "Legal Research",
                desc: "A comprehensive digital index of Intellectual Property case law across CARICOM jurisdictions.",
                tech: ["Legal Research", "Legislative Analysis"],
                color: "from-yellow-600/20 to-amber-600/20",
                span: "md:col-span-2",
            },
            {
                title: "The Naipaul Moot",
                category: "Advocacy",
                desc: "Recipient of the 'Best Oralist' award at the 2024 V.S. Naipaul Regional Mooting Competition.",
                tech: ["Oral Advocacy", "Litigation Strategy"],
                color: "from-stone-600/20 to-neutral-600/20",
                span: "md:col-span-1",
            },
            {
                title: "ESG Frameworks",
                category: "Publication",
                desc: "Featured article: 'Corporate Accountability in T&T's Energy Sector' - UWI Law Review.",
                tech: ["Corporate Governance", "Sustainability"],
                color: "from-red-900/20 to-red-800/20",
                span: "md:col-span-1",
            },
            {
                title: "Legal Aid Initiative",
                category: "Pro Bono",
                desc: "Spearheaded a student-led clinic providing 200+ hours of counsel to underserved communities.",
                tech: ["Client Counseling", "Access to Justice"],
                color: "from-blue-900/20 to-slate-800/20",
                span: "md:col-span-2",
            },
        ],
        skills: ["Constitutional Law", "Contract Drafting", "Legal Research (Westlaw)", "Mediation", "Public Speaking", "Corporate Governance", "Critical Analysis"],
        experience: [
            {
                year: "2025 - Present",
                title: "Legal Intern",
                org: "Pollard & Lee Attorneys at Law",
                desc: "Drafting pleadings and conducting discovery for high-profile civil litigation matters.",
            },
            {
                year: "2024",
                title: "Editor-in-Chief",
                org: "UWI T.A. Marryshow Law Journal",
                desc: "Managed the editorial lifecycle for Volume 12, curating submissions from regional legal scholars.",
            },
        ]
    },
    business: {
        theme: {
            primary: "#10b981", // Emerald 500
            heroGradient: "from-emerald-400 to-teal-600",
        },
        hero: {
            badge: "MSc Finance • Distinction",
            titlePrefix: "Architecting",
            titleHighlight: "Financial Growth",
            subtitle: "Strategic analyst leveraging data-driven insights to optimize capital allocation and drive emerging market innovation.",
            role: "Financial Analyst",
            name: "Michael Smith",
            image: "/michael-smith.png"
        },
        projects: [
            {
                title: "Fintech Adoption Study",
                category: "Market Intelligence",
                desc: "Quantitative analysis of digital wallet penetration in Port of Spain, influencing regional banking strategy.",
                tech: ["Data Modelling", "Market Strategy"],
                color: "from-emerald-600/20 to-green-600/20",
                span: "md:col-span-2",
            },
            {
                title: "Alpha Fund",
                category: "Portfolio Mgmt",
                desc: "Managed a $100k virtual equity portfolio, achieving 15% alpha over the S&P 500 benchmark.",
                tech: ["Asset Allocation", "Risk Analysis"],
                color: "from-cyan-600/20 to-blue-600/20",
                span: "md:col-span-1",
            },
            {
                title: "Venture Consult",
                category: "Strategy",
                desc: "Advisory engagement for 3 campus startups, refining business models for seed funding.",
                tech: ["Venture Capital", "Lean Methodology"],
                color: "from-violet-600/20 to-purple-600/20",
                span: "md:col-span-1",
            },
            {
                title: "Supply Chain Optimization",
                category: "Operations",
                desc: "Designed a logistics framework for a local manufacturer, projected to reduce overhead by 12%.",
                tech: ["Process Engineering", "Cost-Benefit Analysis"],
                color: "from-orange-600/20 to-amber-600/20",
                span: "md:col-span-2",
            },
        ],
        skills: ["Financial Modeling", "Corporate Valuation", "Tableau", "Python for Finance", "Strategic Planning", "Market Research", "Risk Management"],
        experience: [
            {
                year: "2025 - Present",
                title: "Investment Banking Analyst",
                org: "Republic Bank Limited",
                desc: "Performing credit analysis and due diligence for middle-market M&A transactions.",
            },
            {
                year: "2023 - 2024",
                title: "Finance Chair",
                org: "UWI Management Society",
                desc: "Oversaw fiscal strategy and allocated a $50k budget for student development initiatives.",
            },
        ]
    }
};
