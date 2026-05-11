"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Play, Pause, Maximize, Volume2, Settings,
  CheckCircle, Circle, Lock, ArrowLeft,
  Download, MessageSquare, FileText, ChevronRight, ChevronLeft,
  Trophy, ArrowRight, PlayCircle, SkipForward, SkipBack, MonitorPlay,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";

// Mock Data
const courseData = {
  id: "ux-advanced",
  title: "Advanced Wireframing & Prototyping",
  sections: [
    {
      id: "s1",
      title: "Module 1: Foundations",
      lessons: [
        { id: "l1", title: "Introduction to Advanced UX", duration: "05:30", type: "video" },
        { id: "l2", title: "Mastering Auto Layout", duration: "18:45", type: "video" },
        { id: "l3", title: "Component Architecture", duration: "22:10", type: "video" },
      ]
    },
    {
      id: "s2",
      title: "Module 2: Interaction Design",
      lessons: [
        { id: "l4", title: "Interactive Variables", duration: "15:20", type: "video" },
        { id: "l5", title: "Advanced Prototyping", duration: "24:00", type: "video" },
      ]
    }
  ]
};

export function CoursePlayer() {
  const navigate = useRouter();
  const { id } = useParams();

  // State
  const [completedLessons, setCompletedLessons] = useState<string[]>(['l1']);
  const [currentLessonId, setCurrentLessonId] = useState('l2');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showCompletion, setShowCompletion] = useState(false);

  // Derived state
  const allLessons = courseData.sections.flatMap(s => s.lessons);
  const currentLessonIndex = allLessons.findIndex(l => l.id === currentLessonId);
  const currentLesson = allLessons[currentLessonIndex] || allLessons[0];

  const isLessonCompleted = (id: string) => completedLessons.includes(id);

  // A lesson is locked if it's not the first one AND the previous lesson isn't completed
  const isLessonLocked = (index: number) => {
    if (index === 0) return false;
    return !isLessonCompleted(allLessons[index - 1].id);
  };

  const progressPercentage = Math.round((completedLessons.length / allLessons.length) * 100);

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#00685F', '#00524B', '#D9F0ED', '#ffffff'] // Brand red shades
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#00685F', '#00524B', '#D9F0ED', '#ffffff']
      });
    }, 250);
  };

  const handleNext = () => {
    if (!isLessonCompleted(currentLesson.id)) return;

    if (currentLessonIndex < allLessons.length - 1) {
      setCurrentLessonId(allLessons[currentLessonIndex + 1].id);
      setIsPlaying(false);
      setActiveTab('overview');
    } else {
      setShowCompletion(true);
      triggerConfetti();
    }
  };

  const handlePrev = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonId(allLessons[currentLessonIndex - 1].id);
      setIsPlaying(false);
      setActiveTab('overview');
    }
  };

  const toggleComplete = () => {
    if (isLessonCompleted(currentLesson.id)) {
      setCompletedLessons(prev => prev.filter(id => id !== currentLesson.id));
    } else {
      setCompletedLessons(prev => [...prev, currentLesson.id]);
    }
  };

  // Render Completion Screen
  if (showCompletion) {
    return (
      <div className="h-screen w-full bg-[#F8F9FA] flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00524B]/10 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-2xl w-full text-center relative z-10"
        >
          <div className="w-24 h-24 bg-[#00524B]/20 text-[#00685F] rounded-2xl flex items-center justify-center mx-auto mb-8 border border-[#00685F]/10">
            <Trophy size={48} />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-[#2D3436] mb-6 tracking-tight">Level 1 Completed!</h1>
          <p className="text-xl text-[#636E72] mb-10 leading-relaxed">
            Congratulations on completing <strong className="text-[#2D3436]">{courseData.title}</strong>. You've earned a new certificate and unlocked the next level.
          </p>

          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-8 mb-12 text-left max-w-md mx-auto flex items-center gap-6">
            <div className="w-16 h-16 bg-[#F8F9FA] rounded-xl flex items-center justify-center shrink-0 border border-[#00685F]/10">
              <Award className="text-[#FF2E93]" size={32} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#2D3436] mb-1">UX Pro Certificate</h3>
              <p className="text-sm text-[#636E72] mb-3">Issued today</p>
              <button className="text-sm font-medium text-[#00685F] hover:text-[#00524B] flex items-center gap-2 transition-colors">
                <Download size={16} /> Download PDF
              </button>
            </div>
          </div>

          <div className="bg-[#00524B]/10 border border-[#00685F]/20 rounded-2xl p-6 mb-10 max-w-lg mx-auto">
            <h4 className="text-[#00685F] font-medium mb-2 text-sm uppercase tracking-wider">Next Recommended Course</h4>
            <p className="text-[#2D3436] font-semibold text-lg mb-4">UX Research Mastery (Level 2)</p>
            <Link href="/courses" className="inline-flex items-center justify-center gap-2 bg-[#00685F] text-[#2D3436] px-6 py-3 rounded-xl font-medium hover:bg-zinc-800 transition-colors w-full">
              Start Level 2 <ArrowRight size={18} />
            </Link>
          </div>

          <Link href="/dashboard" className="text-[#636E72] hover:text-[#00685F] font-medium transition-colors">
            Return to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-[#F8F9FA] flex overflow-hidden selection:bg-[#00524B]/30 selection:text-[#636E72]">
      {/* Sidebar Navigation */}
      <div className="w-80 border-r border-[#00685F]/10 bg-[#F8F9FA] flex flex-col shrink-0 z-10 hidden md:flex">
        <div className="p-6 border-b border-[#00685F]/10">
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-[#636E72] hover:text-[#00685F] transition-colors mb-6 text-sm font-medium">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <h2 className="text-xl font-semibold text-[#2D3436] mb-6 line-clamp-2">{courseData.title}</h2>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-[#636E72] font-medium">
              <span>Course Progress</span>
              <span className="text-[#00685F]">{progressPercentage}%</span>
            </div>
            <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-[#00685F]/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                className="h-full bg-[#00524B] rounded-full"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          {courseData.sections.map((section) => (
            <div key={section.id}>
              <h3 className="text-xs font-bold text-[#636E72] uppercase tracking-wider mb-3 px-2">{section.title}</h3>
              <div className="space-y-1">
                {section.lessons.map((lesson) => {
                  const idx = allLessons.findIndex(l => l.id === lesson.id);
                  const isCompleted = isLessonCompleted(lesson.id);
                  const isCurrent = currentLessonId === lesson.id;
                  const isLocked = isLessonLocked(idx);

                  return (
                    <button
                      key={lesson.id}
                      onClick={() => !isLocked && setCurrentLessonId(lesson.id)}
                      disabled={isLocked}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-colors ${isCurrent ? 'bg-[#00524B]/10 border border-[#00685F]/20' : 'hover:bg-white border border-transparent'
                        } ${isLocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isCompleted ? (
                          <CheckCircle className="text-[#00685F]" size={18} />
                        ) : isLocked ? (
                          <Lock className="text-zinc-600" size={18} />
                        ) : isCurrent ? (
                          <PlayCircle className="text-[#00685F]" size={18} />
                        ) : (
                          <Circle className="text-zinc-600" size={18} />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium line-clamp-2 ${isCurrent ? 'text-[#636E72]' : isCompleted ? 'text-[#636E72]' : 'text-[#636E72]'
                          }`}>
                          {idx + 1}. {lesson.title}
                        </p>
                        <p className="text-xs text-[#636E72] mt-1 flex items-center gap-1">
                          <MonitorPlay size={12} /> {lesson.duration}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0a]">

        {/* Mobile Header (Shows only on small screens) */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-[#00685F]/10 bg-[#F8F9FA] shrink-0">
          <Link href="/dashboard" className="text-[#636E72] hover:text-[#00685F] p-2">
            <ArrowLeft size={20} />
          </Link>
          <span className="text-sm font-medium text-[#636E72] truncate px-4">{courseData.title}</span>
          <span className="text-xs font-bold text-[#00685F] bg-[#00524B]/10 px-2 py-1 rounded-full">{progressPercentage}%</span>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Video Player Section */}
          <div className="w-full bg-black">
            <div className="max-w-[1200px] mx-auto">
              <div className="relative w-full aspect-video bg-white flex flex-col justify-end group overflow-hidden border-b md:border-x md:border-b border-[#00685F]/10 md:rounded-b-2xl shadow-2xl">

                {/* Video Background Mock */}
                <img
                  src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80"
                  alt="Lesson Video"
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-20 h-20 bg-[#00524B]/90 text-[#2D3436] rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_30px_rgba(113,5,32,0.4)] backdrop-blur"
                  >
                    {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-2" />}
                  </button>
                </div>

                {/* Bottom Controls */}
                <div className={`relative p-4 md:p-6 bg-gradient-to-t from-black via-black/80 to-transparent transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>

                  {/* Progress Bar */}
                  <div className="flex items-center gap-4 text-[#636E72] mb-4">
                    <span className="text-xs font-medium tabular-nums">{isPlaying ? "02:15" : "00:00"}</span>
                    <div className="flex-1 h-1.5 bg-white/20 rounded-full cursor-pointer relative group/progress">
                      <div className="absolute top-0 left-0 h-full bg-[#00524B] rounded-full w-1/3" />
                      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover/progress:opacity-100 transition-opacity" />
                    </div>
                    <span className="text-xs font-medium tabular-nums">{currentLesson.duration}</span>
                  </div>

                  <div className="flex items-center justify-between text-[#2D3436]">
                    <div className="flex items-center gap-4 md:gap-6">
                      <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-[#00685F] transition-colors">
                        {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                      </button>
                      <button onClick={handlePrev} disabled={currentLessonIndex === 0} className="hover:text-[#00685F] transition-colors disabled:opacity-50 disabled:hover:text-[#2D3436]">
                        <SkipBack size={18} fill="currentColor" />
                      </button>
                      <button onClick={handleNext} disabled={!isLessonCompleted(currentLesson.id) && currentLessonIndex === allLessons.length - 1} className="hover:text-[#00685F] transition-colors disabled:opacity-50 disabled:hover:text-[#2D3436]">
                        <SkipForward size={18} fill="currentColor" />
                      </button>
                      <div className="flex items-center gap-2 group/vol hidden sm:flex">
                        <Volume2 size={18} />
                        <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
                          <div className="w-16 h-1 bg-white/30 rounded-full mt-1 ml-2">
                            <div className="w-2/3 h-full bg-[#00524B] rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 md:gap-6">
                      <button className="text-sm font-medium hover:text-[#00685F] transition-colors hidden sm:block">1x</button>
                      <button className="hover:text-[#00685F] transition-colors"><Settings size={18} /></button>
                      <button className="hover:text-[#00685F] transition-colors"><Maximize size={18} /></button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Content Area */}
          <div className="max-w-[1200px] mx-auto w-full px-6 py-10 md:px-12 md:py-12">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
              <div>
                <p className="text-[#00685F] font-medium text-sm mb-2">{courseData.sections.find(s => s.lessons.some(l => l.id === currentLesson.id))?.title}</p>
                <h1 className="text-3xl md:text-4xl font-semibold text-[#2D3436] mb-4">{currentLesson.title}</h1>
                <p className="text-[#636E72] text-lg max-w-2xl leading-relaxed">
                  In this lesson, we will cover the core principles and necessary steps to master this topic, setting a strong foundation for the rest of the module.
                </p>
              </div>

              <button
                onClick={toggleComplete}
                className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium transition-all duration-200 border shrink-0 w-full md:w-auto ${isLessonCompleted(currentLesson.id)
                    ? 'bg-[#00524B]/10 text-[#00685F] border-[#00685F]/10'
                    : 'bg-white text-[#636E72] border-[#00685F]/10 hover:border-[#00685F] hover:text-[#636E72]'
                  }`}
              >
                <CheckCircle size={20} className={isLessonCompleted(currentLesson.id) ? 'text-[#00685F]' : ''} />
                {isLessonCompleted(currentLesson.id) ? 'Completed' : 'Mark as Complete'}
              </button>
            </div>

            {/* Content Tabs */}
            <div className="flex gap-8 border-b border-[#00685F]/10 mb-8 overflow-x-auto no-scrollbar">
              {['overview', 'notes', 'discussions'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-medium capitalize relative whitespace-nowrap transition-colors ${activeTab === tab ? 'text-[#00685F]' : 'text-[#636E72] hover:text-zinc-200'
                    }`}
                >
                  {tab === 'overview' ? 'Overview & Resources' : tab}
                  {activeTab === tab && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00524B]" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Panes */}
            <div className="min-h-[300px]">
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="space-y-10"
                >
                  <div className="prose prose-invert max-w-none text-[#636E72]">
                    <p className="text-base leading-relaxed mb-6">
                      Welcome to this lesson! As we dive deeper, it's crucial to understand how modern interfaces are constructed. We will explore best practices, common pitfalls, and real-world examples to guide your learning.
                    </p>
                    <h3 className="text-xl font-semibold text-[#2D3436] mt-8 mb-4">Key Takeaways</h3>
                    <ul className="list-disc pl-5 space-y-2 mb-8 marker:text-[#00685F]">
                      <li>Understanding the core concepts clearly.</li>
                      <li>Applying methods in practical scenarios.</li>
                      <li>Preparing your workflow for scale.</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-[#2D3436] font-medium mb-4 flex items-center gap-2">
                      <Download size={18} className="text-[#00685F]" /> Downloadable Resources
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center gap-4 bg-white0 border border-[#00685F]/10 p-4 rounded-xl hover:border-[#00685F]/50 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-[#00524B]/10 rounded-lg flex items-center justify-center text-[#00685F]">
                          <FileText size={24} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#2D3436] text-sm font-medium group-hover:text-[#636E72] transition-colors">Lesson Slides Deck</p>
                          <p className="text-[#636E72] text-xs mt-0.5">PDF • 2.4 MB</p>
                        </div>
                        <Download size={18} className="text-[#636E72] group-hover:text-[#00685F] transition-colors" />
                      </div>

                      <div className="flex items-center gap-4 bg-white0 border border-[#00685F]/10 p-4 rounded-xl hover:border-[#00685F]/50 transition-colors cursor-pointer group">
                        <div className="w-12 h-12 bg-[#00524B]/10 rounded-lg flex items-center justify-center text-[#00685F]">
                          <FileText size={24} />
                        </div>
                        <div className="flex-1">
                          <p className="text-[#2D3436] text-sm font-medium group-hover:text-[#636E72] transition-colors">Exercise Files</p>
                          <p className="text-[#636E72] text-xs mt-0.5">ZIP • 15.1 MB</p>
                        </div>
                        <Download size={18} className="text-[#636E72] group-hover:text-[#00685F] transition-colors" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'notes' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-[#636E72] text-sm">Your notes are saved privately for this lesson.</p>
                  </div>
                  <textarea
                    placeholder="Type your notes here. They will be saved automatically..."
                    className="w-full h-64 bg-white0 border border-[#00685F]/10 rounded-xl p-6 text-[#2D3436] focus:outline-none focus:border-[#00685F] resize-none transition-colors"
                  />
                </motion.div>
              )}

              {activeTab === 'discussions' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#00685F] text-[#2D3436] flex items-center justify-center font-bold shrink-0 shadow-lg shadow-[#00685F]/20">Y</div>
                    <div className="flex-1 space-y-4">
                      <textarea
                        placeholder="Ask a question or share a thought..."
                        className="w-full bg-white0 border border-[#00685F]/10 rounded-xl p-4 text-[#2D3436] focus:outline-none focus:border-[#00685F] resize-none h-24 transition-colors"
                      />
                      <div className="flex justify-end">
                        <button className="bg-[#00685F] text-[#2D3436] px-6 py-2.5 rounded-lg font-medium hover:bg-zinc-800 transition-colors shadow-lg shadow-[#00685F]/20">
                          Post Comment
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 pt-6 border-t border-[#00685F]/10">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-[#636E72] shrink-0 font-medium border border-[#00685F]/10">M</div>
                      <div>
                        <div className="flex items-baseline gap-2 mb-1.5">
                          <p className="text-[#2D3436] font-medium text-sm">Maya R.</p>
                          <span className="text-[#636E72] text-xs bg-white px-2 py-0.5 rounded-full">Instructor</span>
                          <span className="text-zinc-600 text-xs mx-1">•</span>
                          <span className="text-[#636E72] text-xs">2 days ago</span>
                        </div>
                        <p className="text-[#636E72] text-sm leading-relaxed">This completely changed how I think about layout. The tip at 12:40 was mind-blowing! Make sure you practice the exercise files provided.</p>
                        <button className="text-xs text-[#00685F] hover:text-[#636E72] font-medium mt-3 transition-colors">Reply</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-[#00685F]/10 pt-8 mt-12 gap-4">
              <button
                onClick={handlePrev}
                disabled={currentLessonIndex === 0}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 bg-white rounded-xl font-medium text-[#2D3436] hover:bg-[#F8F9FA] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={20} /> Previous Lesson
              </button>

              <div className="hidden sm:block text-[#636E72] text-sm">
                Lesson {currentLessonIndex + 1} of {allLessons.length}
              </div>

              <button
                onClick={handleNext}
                disabled={!isLessonCompleted(currentLesson.id)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-[#00524B] rounded-xl font-medium text-[#2D3436] hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[#F8F9FA] disabled:text-[#636E72] shadow-lg shadow-[#00685F]/20 disabled:shadow-none"
              >
                {currentLessonIndex === allLessons.length - 1 ? 'Finish Course' : 'Next Lesson'} <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
