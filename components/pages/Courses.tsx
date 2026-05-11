"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Lock, CheckCircle,
  PlayCircle, Award, Layers, Search,
  Map, Sparkles, BookOpen, User, Star
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Mock Data for Learning Paths
const learningPaths = [
  {
    id: "ux-design",
    name: "UX Design Path",
    description: "Master the complete user experience process from research to prototyping.",
    icon: <Map className="text-[#00685F]" size={32} />,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80",
    totalLevels: 5,
    packagePrice: 499,
    discountedPrice: 399,
    levels: [
      { id: "l1", title: "UX Foundations", difficulty: "Beginner", description: "Learn the core principles of UX, human-centered design, and basic workflows.", price: 99, status: "completed" },
      { id: "l2", title: "UX Research Methods", difficulty: "Intermediate", description: "Conduct user interviews, surveys, and analyze data to find insights.", price: 129, status: "current" },
      { id: "l3", title: "Interaction Design", difficulty: "Intermediate", description: "Design intuitive user flows, information architecture, and micro-interactions.", price: 129, status: "locked" },
      { id: "l4", title: "UI & Prototyping", difficulty: "Advanced", description: "Build high-fidelity mockups and interactive prototypes using industry tools.", price: 149, status: "locked" },
      { id: "l5", title: "Portfolio Project", difficulty: "Advanced", description: "Apply all your skills to build a complete case study for your portfolio.", price: 149, status: "locked" },
    ]
  },
  {
    id: "ux-research",
    name: "UX Research Path",
    description: "Dive deep into qualitative and quantitative research methodologies.",
    icon: <Search className="text-[#00685F]" size={32} />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80",
    totalLevels: 4,
    packagePrice: 399,
    discountedPrice: 299,
    levels: [
      { id: "r1", title: "Research Fundamentals", difficulty: "Beginner", description: "Introduction to research methods and bias avoidance.", price: 99, status: "locked" },
      { id: "r2", title: "Qualitative Methods", difficulty: "Intermediate", description: "Mastering contextual inquiry and user interviews.", price: 129, status: "locked" },
      { id: "r3", title: "Quantitative Methods", difficulty: "Intermediate", description: "A/B testing, surveys, and analytics deep dive.", price: 129, status: "locked" },
      { id: "r4", title: "Research Synthesis", difficulty: "Advanced", description: "Creating personas, journey maps, and executive reports.", price: 149, status: "locked" },
    ]
  },
  {
    id: "ui-design",
    name: "UI Design Path",
    description: "Learn to create beautiful, accessible, and systematic user interfaces.",
    icon: <Layers className="text-[#00685F]" size={32} />,
    image: "https://images.unsplash.com/photo-1561089489-f13d5e730d72?auto=format&fit=crop&q=80",
    totalLevels: 4,
    packagePrice: 399,
    discountedPrice: 299,
    levels: [
      { id: "ui1", title: "Visual Design Basics", difficulty: "Beginner", description: "Color theory, typography, and grid systems.", price: 99, status: "completed" },
      { id: "ui2", title: "Component Design", difficulty: "Intermediate", description: "Building reusable components and variants.", price: 129, status: "completed" },
      { id: "ui3", title: "Design Systems", difficulty: "Advanced", description: "Creating and maintaining comprehensive design systems.", price: 149, status: "completed" },
      { id: "ui4", title: "Advanced Animation", difficulty: "Advanced", description: "Motion design principles for UI.", price: 129, status: "completed" },
    ]
  },
  {
    id: "kiux",
    name: "KIUX Path",
    description: "The future of design: Integrating AI and Machine Learning into UX.",
    icon: <Sparkles className="text-[#00685F]" size={32} />,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80",
    totalLevels: 5,
    packagePrice: 599,
    discountedPrice: 449,
    levels: [
      { id: "k1", title: "AI for Designers", difficulty: "Beginner", description: "Understanding LLMs and generative UI capabilities.", price: 129, status: "locked" },
      { id: "k2", title: "Prompt Engineering UX", difficulty: "Intermediate", description: "Designing interfaces for chat and AI interactions.", price: 149, status: "locked" },
      { id: "k3", title: "Agentic Workflows", difficulty: "Advanced", description: "Mapping user journeys with autonomous AI agents.", price: 149, status: "locked" },
      { id: "k4", title: "Ethics & Trust", difficulty: "Advanced", description: "Designing transparent and ethical AI experiences.", price: 129, status: "locked" },
      { id: "k5", title: "Future Paradigms", difficulty: "Expert", description: "Spatial computing and neuro-interfaces.", price: 199, status: "locked" },
    ]
  }
];

export function Courses() {
  const navigate = useRouter();
  const [selectedPathId, setSelectedPathId] = useState<string | null>(null);

  const selectedPath = learningPaths.find(p => p.id === selectedPathId);

  const handleBuyLevel = (levelId: string) => {
    navigate.push(`/courses/level-${levelId}`);
  };

  const handleBuyPackage = (pathId: string) => {
    navigate.push("/cart");
  };

  // Scroll to top when path changes
  if (typeof window !== "undefined" && selectedPathId) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#F8F9FA] text-[#2D3436] selection:bg-[#00524B]/30 selection:text-[#636E72]">

      {/* Container */}
      <div className="max-w-7xl mx-auto px-6">

        <AnimatePresence mode="wait">
          {!selectedPathId ? (
            /* --- PATHS OVERVIEW VIEW --- */
            <motion.div
              key="paths-grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-16 mt-8">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-[#2D3436]">Learning Paths</h1>
                <p className="text-[#636E72] text-lg max-w-2xl leading-relaxed">
                  Structured curriculum designed by industry experts. Choose a path, progress through levels, and master the skills you need for your career.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {learningPaths.map((path) => (
                  <motion.div
                    key={path.id}
                    whileHover={{ y: -4 }}
                    className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#00685F]/50 transition-colors group flex flex-col"
                  >
                    <div className="h-48 relative overflow-hidden">
                      <img
                        src={path.image}
                        alt={path.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 mix-blend-luminosity group-hover:mix-blend-normal"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                      <div className="absolute bottom-6 left-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#F8F9FA]/80 backdrop-blur-md border border-[#00685F]/10 rounded-2xl flex items-center justify-center shadow-lg shadow-[#00685F]/5">
                          {path.icon}
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold text-[#2D3436] group-hover:text-[#636E72] transition-colors">{path.name}</h2>
                          <p className="text-[#00685F] font-medium text-sm">{path.totalLevels} Levels</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-[#636E72] text-base mb-8 flex-1 leading-relaxed">
                        {path.description}
                      </p>

                      <button
                        onClick={() => setSelectedPathId(path.id)}
                        className="w-full bg-[#F8F9FA] text-[#2D3436] font-medium py-4 rounded-xl flex items-center justify-center gap-2 group-hover:bg-[#00685F] transition-colors"
                      >
                        View Levels <ArrowRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* --- PATH DETAILS (LEVELS) VIEW --- */
            <motion.div
              key="path-details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Back Button */}
              <button
                onClick={() => setSelectedPathId(null)}
                className="flex items-center gap-2 text-[#636E72] hover:text-[#636E72] transition-colors mb-10 mt-4 group font-medium"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Paths
              </button>

              {/* Path Header */}
              <div className="flex flex-col lg:flex-row gap-12 mb-16 items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#00524B]/10 border border-[#00685F]/20 text-[#00685F] rounded-2xl flex items-center justify-center shadow-lg shadow-[#00685F]/10">
                      {selectedPath?.icon}
                    </div>
                    <div>
                      <h1 className="text-4xl font-bold text-[#2D3436] mb-1">{selectedPath?.name}</h1>
                      <p className="text-[#00685F] font-medium">{selectedPath?.totalLevels} Levels to Mastery</p>
                    </div>
                  </div>
                  <p className="text-[#636E72] text-lg leading-relaxed max-w-2xl mb-8">
                    {selectedPath?.description} Complete previous levels to unlock the next stages. You can purchase levels individually or get the full package at a discounted rate.
                  </p>

                  {/* Progress Indicator */}
                  {selectedPath && (
                    <div className="max-w-md bg-white p-5 rounded-2xl border border-[#00685F]/10">
                      <div className="flex justify-between text-sm font-medium mb-3">
                        <span className="text-[#2D3436]">Path Progress</span>
                        <span className="text-[#00685F]">
                          {Math.round((selectedPath.levels.filter(l => l.status === 'completed').length / selectedPath.totalLevels) * 100)}%
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-[#F8F9FA] rounded-full overflow-hidden border border-[#00685F]/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(selectedPath.levels.filter(l => l.status === 'completed').length / selectedPath.totalLevels) * 100}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-[#00524B] rounded-full relative"
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Purchase Full Package Card */}
                <div className="w-full lg:w-96 shrink-0 bg-gradient-to-b from-[#D7093D]/10 to-white border border-[#00685F]/10 rounded-2xl p-8 relative overflow-hidden shadow-[0_0_40px_rgba(113,5,32,0.1)]">
                  <div className="absolute top-0 right-0 p-4">
                    <Sparkles className="text-[#00685F]/40" size={64} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#2D3436] mb-2">Buy Full Package</h3>
                  <p className="text-[#636E72] text-sm mb-6">Get access to all {selectedPath?.totalLevels} levels and save.</p>

                  <div className="flex items-end gap-3 mb-8">
                    <span className="text-5xl font-bold text-[#2D3436]">${selectedPath?.discountedPrice}</span>
                    <span className="text-xl text-[#636E72] line-through mb-1">${selectedPath?.packagePrice}</span>
                  </div>

                  <ul className="space-y-3 mb-8 text-sm text-[#636E72]">
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#00685F]" /> Lifetime access to all levels</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#00685F]" /> Certificate upon completion</li>
                    <li className="flex items-center gap-2"><CheckCircle size={16} className="text-[#00685F]" /> Exclusive community access</li>
                  </ul>

                  <button
                    onClick={() => handleBuyPackage(selectedPath?.id || "")}
                    className="w-full bg-[#00685F] text-[#2D3436] font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white transition-all shadow-lg shadow-[#00685F]/25"
                  >
                    Enroll in Full Path <ArrowRight size={18} />
                  </button>
                </div>
              </div>

              {/* Roadmap / Levels List */}
              <div className="relative">
                {/* Vertical Line for Roadmap */}
                <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-[#F8F9FA] hidden md:block" />

                <div className="space-y-6">
                  {selectedPath?.levels.map((level, index) => {
                    const isCompleted = level.status === "completed";
                    const isCurrent = level.status === "current";
                    const isLocked = level.status === "locked";

                    return (
                      <div key={level.id} className="relative flex flex-col md:flex-row gap-6 items-start group">

                        {/* Roadmap Node */}
                        <div className="hidden md:flex flex-col items-center mt-6 z-10">
                          <div className={`w-16 h-16 rounded-full border-4 border-[#F8F9FA] flex items-center justify-center shadow-lg transition-colors duration-300 ${isCompleted ? 'bg-[#00685F] text-[#2D3436]' :
                            isCurrent ? 'bg-white border-[#00685F] text-[#00685F]' :
                              'bg-white text-zinc-600'
                            }`}>
                            {isCompleted ? <CheckCircle size={28} /> :
                              isLocked ? <Lock size={28} /> :
                                <span className="text-xl font-bold">{index + 1}</span>}
                          </div>
                        </div>

                        {/* Level Card */}
                        <div className={`flex-1 w-full bg-white border rounded-2xl p-6 md:p-8 transition-all duration-300 ${isCurrent ? 'border-[#00685F]/50 shadow-[0_0_30px_rgba(113,5,32,0.05)]' :
                          isCompleted ? 'border-[#00685F]/10 hover:border-[#00685F]/10' :
                            'border-[#00685F]/10/50 opacity-75'
                          }`}>

                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">

                            {/* Level Info */}
                            <div className="flex-1">
                              <div className="flex flex-wrap items-center gap-3 mb-4">
                                <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${isCompleted ? 'bg-[#00524B]/10 text-[#00685F]' :
                                  isCurrent ? 'bg-[#00685F] text-[#2D3436]' :
                                    'bg-[#F8F9FA] text-[#636E72]'
                                  }`}>
                                  Level {index + 1}
                                </span>
                                <span className="text-[#636E72] text-sm font-medium flex items-center gap-1.5">
                                  <Award size={14} /> {level.difficulty}
                                </span>
                              </div>

                              <h3 className={`text-2xl font-bold mb-3 ${isLocked ? 'text-[#636E72]' : 'text-[#2D3436]'}`}>
                                {level.title}
                              </h3>
                              <p className="text-[#636E72] text-base leading-relaxed max-w-2xl mb-6">
                                {level.description}
                              </p>

                              {/* Status Indicators */}
                              {isCompleted && (
                                <p className="text-[#00685F] font-medium flex items-center gap-2 text-sm">
                                  <CheckCircle size={16} /> Completed on Oct 24, 2025
                                </p>
                              )}

                              {isLocked && (
                                <p className="text-[#636E72] font-medium flex items-center gap-2 text-sm bg-[#F8F9FA] inline-flex px-4 py-2 rounded-lg">
                                  <Lock size={16} /> Complete previous Level to unlock next
                                </p>
                              )}
                            </div>

                            {/* Action Area */}
                            <div className="lg:w-64 shrink-0 flex flex-col items-start lg:items-end justify-center border-t lg:border-t-0 lg:border-l border-[#00685F]/10 pt-6 lg:pt-0 lg:pl-8">
                              {isCompleted ? (
                                <Link href="/dashboard" className="w-full py-3 px-6 rounded-xl bg-[#F8F9FA] text-[#2D3436] font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                                  Review Course
                                </Link>
                              ) : isCurrent ? (
                                <Link href={`/learn/${selectedPath?.id}-${level.id}`} className="w-full py-3 px-6 rounded-xl bg-[#00685F] text-[#2D3436] font-medium hover:bg-zinc-800 transition-colors shadow-lg shadow-[#00685F]/20 flex items-center justify-center gap-2 group-hover:scale-105">
                                  Continue Learning <PlayCircle size={18} />
                                </Link>
                              ) : (
                                <>
                                  <div className="text-2xl font-bold text-[#2D3436] mb-4">${level.price}</div>
                                  <Link
                                    href={`/courses/level-${level.id}`}
                                    className="w-full py-3 px-6 rounded-xl bg-[#F8F9FA] text-[#2D3436] font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                  >
                                    View Details & Enroll
                                  </Link>
                                </>
                              )}
                            </div>

                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
