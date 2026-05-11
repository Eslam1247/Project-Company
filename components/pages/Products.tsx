"use client";

import { ShoppingCart, Check, Download } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: "ui-kit-pro",
    title: "Premium SaaS UI Kit",
    type: "UI Kit",
    price: "$49",
    img: "https://images.unsplash.com/photo-1699040309386-11c615ed64d5?auto=format&fit=crop&q=80",
    description: "The ultimate UI kit for modern web applications. Speed up your design process with 500+ perfectly crafted, accessible, and responsive components built on a robust design system.",
    includes: [
      "500+ React & Figma components",
      "Dark & Light mode ready",
      "Global color & typography tokens",
      "Responsive layout grids",
      "Lifetime updates"
    ]
  },
  {
    id: "ux-research-templates",
    title: "UX Research Master Toolkit",
    type: "UX Templates",
    price: "$29",
    img: "https://images.unsplash.com/photo-1582601231162-132ca60713d6?auto=format&fit=crop&q=80",
    description: "Everything you need to conduct, synthesize, and present user research like a senior designer. Includes interview scripts, usability testing plans, and executive report templates.",
    includes: [
      "20+ Notion & FigJam templates",
      "Interview scripts & guides",
      "Usability testing scorecards",
      "Journey mapping templates",
      "Research presentation deck"
    ]
  },
  {
    id: "wireframing-library",
    title: "Lo-Fi Wireframing Library",
    type: "Design Resources",
    price: "Free",
    img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80",
    description: "A comprehensive library of low-fidelity components to help you rapidly ideate and validate concepts before committing to high-fidelity designs.",
    includes: [
      "250+ drag-and-drop components",
      "Mobile & Desktop layouts",
      "Auto-layout enabled",
      "Built-in annotation tools"
    ]
  }
];

export function Products() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Hero Banner */}
      <div className="bg-[#00524B] relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay bg-cover" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-semibold text-[#2D3436] mb-6 tracking-tight">Digital Products</h1>
          <p className="text-xl text-[#636E72] max-w-2xl mx-auto">
            High-quality design resources, templates, and UI kits to accelerate your workflow.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-24">
        <div className="space-y-32">
          {products.map((product, idx) => (
            <div key={product.id} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
              {/* Product Visual */}
              <div className="flex-1 w-full bg-white border border-[#E5E7EB] rounded-[2.5rem] p-4 lg:p-8 relative">
                <div className="absolute top-8 left-8 bg-[#F8F9FA]/80 backdrop-blur border border-[#00685F]/10 text-[#2D3436] text-xs font-semibold px-4 py-2 rounded-full z-10 uppercase tracking-wider">
                  {product.type}
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#00685F]/10 shadow-2xl shadow-[#F8F9FA]/50">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FA]/50 to-transparent mix-blend-multiply" />
                </div>
              </div>

              {/* Product Details */}
              <div className="flex-1 space-y-8">
                <div>
                  <h2 className="text-3xl md:text-5xl font-semibold text-[#2D3436] mb-6">{product.title}</h2>
                  <p className="text-xl text-[#636E72] leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="bg-white border border-[#00685F]/10 p-8 rounded-2xl">
                  <h3 className="text-lg font-semibold text-[#2D3436] mb-6">What's included</h3>
                  <ul className="space-y-4">
                    {product.includes.map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#00524B]/10 text-[#00685F] flex items-center justify-center shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </div>
                        <span className="text-[#636E72]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <span className="text-4xl font-semibold text-[#2D3436] tracking-tight">{product.price}</span>
                  <Link href="/cart" className="flex-1 bg-white text-[#F8F9FA] px-8 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 text-lg">
                    {product.price === "Free" ? (
                      <>
                        Download Now <Download size={20} />
                      </>
                    ) : (
                      <>
                        Buy Now <ShoppingCart size={20} />
                      </>
                    )}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
