
import React from 'react';
import { Star, Zap, Award, BookOpen, TrendingUp } from 'lucide-react';

export const HeroVisual: React.FC = () => {
    return (
        <div className="relative w-full max-w-[540px] mx-auto lg:ml-auto select-none pointer-events-none">

            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] shadow-strong animate-fade-in"
                style={{ background: "var(--color-card)", aspectRatio: "4/4.5" }}
            >
                <div className="absolute inset-0 bg-mesh-dark opacity-50" />
                <div className="absolute inset-0 bg-grid-subtle opacity-30" />

                {/* Glow orb */}
                <div className="absolute top-1/4 right-1/4 w-56 h-56 bg-brand-500/15 rounded-full blur-[80px]" />
                <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-accent-500/10 rounded-full blur-[60px]" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-between p-8">
                    {/* Top */}
                    <div className="flex items-center justify-between">
                        <span className="section-label">
                            <Zap className="h-3 w-3 fill-current" />
                            Best Seller
                        </span>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-dark">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-2.5 w-2.5 text-accent-400 fill-current" />)}
                            <span className="text-[10px] font-semibold text-[#2D3436] ml-1">5.0</span>
                        </div>
                    </div>

                    {/* Middle */}
                    <div className="space-y-4">
                        <div className="glass-dark rounded-xl p-5 space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">Your Progress</p>
                                <span className="text-brand-400 font-bold text-sm">68%</span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-white">
                                <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-400" style={{ width: "68%" }} />
                            </div>
                            <div className="space-y-2">
                                {[
                                    { label: "Design Thinking Process", done: true },
                                    { label: "User Research Methods", done: true },
                                    { label: "Wireframing Essentials", done: false },
                                ].map((lesson) => (
                                    <div key={lesson.label} className="flex items-center gap-2.5">
                                        <div className={`h-4 w-4 rounded-full flex items-center justify-center flex-shrink-0 ${lesson.done ? 'bg-brand-500' : 'border border-[#E5E7EB] bg-white'}`}>
                                            {lesson.done && <span className="text-[#2D3436]" style={{ fontSize: "8px" }}>✓</span>}
                                        </div>
                                        <span className={`text-[11px] font-medium ${lesson.done ? 'text-[#2D3436]/50 line-through' : 'text-[#2D3436]/80'}`}>{lesson.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom */}
                    <div className="space-y-3">
                        <p className="text-text-muted text-[10px] font-medium uppercase tracking-wider">Currently studying</p>
                        <h3 className="text-[#2D3436] text-2xl font-bold tracking-tight leading-tight">
                            Advanced<br />Product Design
                        </h3>
                        <div className="flex items-center gap-4">
                            <span className="text-text-muted text-[10px] font-medium">12 Modules</span>
                            <span className="w-1 h-1 rounded-full bg-text-disabled" />
                            <span className="text-text-muted text-[10px] font-medium">2.4k Students</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating badge 1 — top right */}
            <div className="absolute -top-3 -right-3 glass-dark border border-[#E5E7EB] px-4 py-3 rounded-xl shadow-strong animate-slide-up delay-300">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-brand">
                        <TrendingUp className="h-4 w-4 text-[#2D3436]" />
                    </div>
                    <div>
                        <p className="text-[#2D3436] font-bold text-xs leading-none">+340%</p>
                        <p className="text-text-muted text-[9px] mt-1 font-medium">Avg. Salary Boost</p>
                    </div>
                </div>
            </div>

            {/* Floating badge 2 — bottom left */}
            <div className="absolute -bottom-3 -left-3 glass-dark border border-[#E5E7EB] px-4 py-3 rounded-xl shadow-strong animate-slide-up delay-500">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg border border-[#E5E7EB] flex items-center justify-center text-accent-400"
                        style={{ background: "var(--color-surface)" }}
                    >
                        <Award className="h-4 w-4" />
                    </div>
                    <div>
                        <p className="text-[#2D3436] font-bold text-xs leading-none">Certified</p>
                        <p className="text-text-muted text-[9px] mt-1 font-medium">Globally Recognized</p>
                    </div>
                </div>
            </div>

            {/* Live students badge */}
            <div className="absolute top-1/2 -right-5 -translate-y-1/2 glass-dark border border-[#E5E7EB] px-3 py-2.5 rounded-lg flex items-center gap-2 animate-float">
                <div className="flex -space-x-1.5">
                    {["#7C3AED", "#3B82F6", "#10B981"].map((c, i) => (
                        <div key={i} className="h-5 w-5 rounded-full border border-card" style={{ background: c }} />
                    ))}
                </div>
                <div>
                    <p className="text-[#2D3436] font-semibold text-[10px] leading-none">2.4k live</p>
                    <p className="text-text-muted text-[8px]">Now online</p>
                </div>
            </div>
        </div>
    );
};
