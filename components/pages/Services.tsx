"use client";

import { ArrowRight, Search, Activity, Layout, Layers } from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "ux-audit",
    title: "UX Audit",
    icon: <Activity className="text-[#00685F]" size={32} />,
    problem: "Your product suffers from high bounce rates, low conversion, or users complaining about usability issues, but you aren't sure exactly why.",
    solution: "A comprehensive usability evaluation identifying friction points, accessibility issues, and actionable recommendations to improve KPIs.",
    process: [
      "Heuristic evaluation of key user flows",
      "Analytics review & drop-off analysis",
      "Actionable UX report with priority matrix"
    ]
  },
  {
    id: "ux-research",
    title: "UX Research",
    icon: <Search className="text-[#00685F]" size={32} />,
    problem: "You're building a new feature or product but lack qualitative insights on what your users actually need, risking a product-market mismatch.",
    solution: "Deep-dive qualitative and quantitative user research that uncovers real user pain points, needs, and mental models.",
    process: [
      "User interviews & contextual inquiry",
      "Surveys & quantitative data gathering",
      "Persona creation & journey mapping"
    ]
  },
  {
    id: "ui-design",
    title: "UI Design",
    icon: <Layout className="text-[#00685F]" size={32} />,
    problem: "Your interface feels outdated, lacks consistency, or doesn't align with your brand's modern positioning.",
    solution: "Stunning, accessible, and highly functional visual interfaces that elevate your brand and delight your users.",
    process: [
      "Visual direction & moodboarding",
      "High-fidelity interface design",
      "Interactive prototyping & handoff"
    ]
  },
  {
    id: "product-design",
    title: "Product Design",
    icon: <Layers className="text-[#00685F]" size={32} />,
    problem: "You need an end-to-end design partner to take an idea from a rough concept to a fully realized, market-ready digital product.",
    solution: "A complete design lifecycle engagement, blending business strategy, user experience, and visual design.",
    process: [
      "Product strategy & ideation",
      "Wireframing & user testing",
      "Final UI design & design system"
    ]
  }
];

export function Services() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Hero Banner */}
      <div className="bg-[#00524B] relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1735948055457-8d816fb80a87?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay bg-cover" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-semibold text-[#2D3436] mb-6 tracking-tight">Enterprise UX Services</h1>
          <p className="text-xl text-[#636E72] max-w-3xl mx-auto">
            Partner with our seasoned experts to audit, research, and redesign your digital products for scale and conversion.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-24">
        <div className="space-y-24">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
            >
              {/* Text Content */}
              <div className="flex-1">
                <div className="w-16 h-16 bg-white border border-[#E5E7EB] rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-[#00685F]/5 shadow-[#F8F9FA]">
                  {service.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold text-[#2D3436] mb-8">{service.title}</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm font-semibold text-[#636E72] uppercase tracking-wider mb-3">The Problem</h3>
                    <p className="text-[#636E72] text-lg leading-relaxed">{service.problem}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#636E72] uppercase tracking-wider mb-3">The Solution</h3>
                    <p className="text-[#636E72] text-lg leading-relaxed">{service.solution}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#636E72] uppercase tracking-wider mb-4">The Process</h3>
                    <ul className="space-y-4">
                      {service.process.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full bg-white border border-[#E5E7EB] flex items-center justify-center text-xs font-bold text-[#2D3436] shrink-0">
                            {sIdx + 1}
                          </div>
                          <span className="text-[#636E72]">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-white text-[#F8F9FA] px-8 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors">
                    Request {service.title}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>

              {/* Abstract Visual */}
              <div className="flex-1 w-full aspect-square md:aspect-[4/3] bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden relative group">
                {/* Fallback pattern / image depending on the service */}
                <img
                  src={`https://images.unsplash.com/photo-${idx === 0 ? "1582601231162-132ca60713d6" :
                      idx === 1 ? "1622117515670-fcb02499491f" :
                        idx === 2 ? "1699040309386-11c615ed64d5" :
                          "1571973947322-612e31b82c08"
                    }?auto=format&fit=crop&q=80`}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FA] via-[#F8F9FA]/20 to-transparent mix-blend-multiply" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
