"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Play, CheckCircle, Star, Users, Clock, Award, MoveLeft } from "lucide-react";

export function CourseDetails() {
  const { id } = useParams();

  // Mock fetching course data based on id
  const course = {
    title: "Advanced Wireframing & Prototyping",
    instructor: "Sarah Jenkins",
    role: "Senior Product Designer @ DesignCorp",
    level: "Advanced",
    duration: "8 Weeks",
    students: "1,240",
    rating: "4.9",
    reviews: "320",
    img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80",
    description: "Take your low-fidelity concepts to high-fidelity interactive prototypes. Learn to master components, auto-layout, advanced variables, and complex interaction patterns to communicate your vision to stakeholders and developers clearly.",
    whatYouWillLearn: [
      "Master component-driven design and complex variants.",
      "Build robust design systems from scratch.",
      "Implement advanced auto-layout techniques for responsive UI.",
      "Create high-fidelity interactive prototypes with variables.",
      "Prepare developer handoff files that developers will love.",
      "Conduct usability tests directly with your prototypes."
    ],
    curriculum: [
      { week: "Week 1", title: "Foundations of Components", lessons: 4, duration: "2h 15m" },
      { week: "Week 2", title: "Mastering Auto Layout", lessons: 5, duration: "3h 40m" },
      { week: "Week 3", title: "Variables and Tokens", lessons: 6, duration: "4h 10m" },
      { week: "Week 4", title: "Interactive Prototyping", lessons: 8, duration: "5h 20m" },
    ]
  };

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#F8F9FA] text-zinc-50">
      {/* Course Hero */}
      <div className="border-b border-[#00685F]/10 bg-[#00524B] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1735948055457-8d816fb80a87?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay object-cover w-full h-full" />
        <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
          <Link href="/courses" className="inline-flex items-center gap-2 text-[#636E72]/70 hover:text-[#2D3436] transition-colors mb-8 text-sm">
            <MoveLeft size={16} /> Back to Learning Paths
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex gap-3 mb-6">
                <span className="bg-[#00685F] text-[#2D3436] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
                  Design Level
                </span>
                <span className="bg-white border border-[#00685F]/30 text-[#636E72] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                  {course.level}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-semibold leading-[1.1] text-[#2D3436] mb-6">
                {course.title}
              </h1>
              <p className="text-xl text-[#636E72]/90 mb-8 max-w-xl leading-relaxed">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-6 mb-8 text-sm text-[#636E72]">
                <div className="flex items-center gap-2 bg-white0 px-3 py-1.5 rounded-lg border border-[#00685F]/20">
                  <Star className="text-amber-400" size={18} fill="currentColor" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-[#636E72]/60">({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2 bg-white0 px-3 py-1.5 rounded-lg border border-[#00685F]/20">
                  <Clock className="text-[#2D3436]" size={18} />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2 bg-white0 px-3 py-1.5 rounded-lg border border-[#00685F]/20">
                  <Play className="text-[#2D3436]" size={18} />
                  <span>23 Lessons</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Link href="/checkout" className="bg-white text-[#00685F] px-8 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors shadow-2xl">
                  Subscribe to Level — $49/mo
                </Link>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-[#00685F]/30 shadow-2xl group">
              <img src={course.img} alt="Course preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#00524B]/20 group-hover:bg-[#00685F]/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-2xl shadow-[#00685F]/20">
                  <Play className="text-[#00685F] ml-2" size={32} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-16">
          {/* Overview / What you'll learn */}
          <section>
            <h2 className="text-3xl font-semibold text-[#2D3436] mb-8">What you will learn</h2>
            <div className="bg-white0 border border-[#00685F]/10 p-8 rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.whatYouWillLearn.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <CheckCircle className="text-[#00685F] shrink-0 mt-1" size={20} />
                    <span className="text-[#636E72] leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Curriculum */}
          <section>
            <h2 className="text-3xl font-semibold text-[#2D3436] mb-8">Course Curriculum</h2>
            <div className="space-y-4">
              {course.curriculum.map((module, idx) => (
                <div key={idx} className="bg-white border border-[#E5E7EB] p-6 rounded-2xl hover:border-[#00685F]/10 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[#00685F] text-sm font-semibold mb-2">{module.week}</p>
                      <h3 className="text-xl font-medium text-[#2D3436]">{module.title}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[#636E72] text-sm mb-1">{module.lessons} Lessons</p>
                      <p className="text-[#636E72] text-xs">{module.duration}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="text-3xl font-semibold text-[#2D3436] mb-8">Student Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "Alex R.", role: "Product Designer", review: "The best advanced course I've taken. The modules on variables completely changed how I build prototypes." },
                { name: "Sam L.", role: "UX Engineer", review: "Sarah explains complex components incredibly well. Worth every penny." }
              ].map((review, idx) => (
                <div key={idx} className="bg-white border border-[#E5E7EB] p-6 rounded-2xl">
                  <div className="flex items-center gap-2 mb-4 text-amber-400">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <p className="text-[#636E72] italic mb-6">"{review.review}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-sm font-bold text-[#2D3436]">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#2D3436]">{review.name}</p>
                      <p className="text-xs text-[#636E72]">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-white border border-[#E5E7EB] p-8 rounded-2xl sticky top-28">
            <h3 className="text-xl font-semibold text-[#2D3436] mb-6">Your Instructor</h3>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-[#F8F9FA] overflow-hidden border-2 border-[#00685F]/10">
                <img
                  src="https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
                  alt={course.instructor}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-[#2D3436] text-lg">{course.instructor}</p>
                <p className="text-sm text-[#636E72]">{course.role}</p>
              </div>
            </div>
            <p className="text-[#636E72] text-sm mb-8 leading-relaxed">
              Sarah has 10+ years of experience leading design teams at top-tier tech companies. She focuses on systematic design and scalability.
            </p>

            <hr className="border-[#00685F]/10 my-8" />

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#636E72]">Certificate</span>
                <span className="text-[#2D3436] font-medium flex items-center gap-2"><Award size={16} className="text-[#00685F]" /> Yes</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#636E72]">Access</span>
                <span className="text-[#2D3436] font-medium">Lifetime</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#636E72]">Level</span>
                <span className="text-[#2D3436] font-medium">{course.level}</span>
              </div>
            </div>

            <Link href="/checkout" className="block bg-[#00685F] text-[#2D3436] w-full py-4 rounded-xl font-medium text-center hover:bg-zinc-800 transition-colors shadow-lg">
              Subscribe Now
            </Link>
            <p className="text-center text-xs text-[#636E72] mt-4">Cancel anytime. 7-day free trial.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
