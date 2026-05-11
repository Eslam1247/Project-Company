"use client";

import { ArrowRight, Play, Star, Users, CheckCircle, Shield, MoveRight } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#F8F9FA]/80 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover"
          >
            <source src="https://cdn.coverr.co/videos/coverr-dark-abstract-background-2720/1080p.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-[#2D3436] mb-8 leading-[1.1]">
              Master UX/UI Design. <br className="hidden md:block" /> Elevate Your Career.
            </h1>
            <p className="text-xl text-[#636E72] mb-12 leading-relaxed max-w-2xl mx-auto">
              UX Talkabout is your definitive destination for learning UX design, discovering premium design resources, and leveraging top-tier UX services for your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/courses"
                className="bg-[#00685F] text-[#2D3436] px-10 py-4 rounded-full text-center font-medium hover:bg-white hover:text-[#00685F] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#00685F]/5 shadow-[#00685F]/20"
              >
                Choose Course
                <ArrowRight size={18} />
              </Link>
              <Link href="/services"
                className="bg-white/80 backdrop-blur border border-[#00685F]/10 text-[#2D3436] px-10 py-4 rounded-full text-center font-medium hover:bg-[#F8F9FA] hover:border-[#E5E7EB] transition-all flex items-center justify-center"
              >
                Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>



      {/* Courses Preview Section */}
      <section className="py-24 bg-[#00524B] ">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-semibold text-[#2D3436] mb-6">Featured Courses</h2>
              <p className="text-[#636E72] text-lg">
                High-impact, structured learning material designed to transform you into a senior product designer.
              </p>
            </div>
            <Link href="/courses" className="text-[#2D3436] font-medium flex items-center gap-2 hover:gap-4 transition-all pb-2">
              View all courses <MoveRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                title: "Advanced Wireframing & Prototyping",
                instructor: "Sarah Jenkins",
                level: "Advanced",
                duration: "8 Weeks",
                img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80"
              },
              {
                id: 2,
                title: "User Research Mastery",
                instructor: "Michael Chen",
                level: "Intermediate",
                duration: "6 Weeks",
                img: "https://images.unsplash.com/photo-1582601231162-132ca60713d6?auto=format&fit=crop&q=80"
              },
              {
                id: 3,
                title: "UI Design Systems & Components",
                instructor: "Emma Watson",
                level: "Beginner",
                duration: "10 Weeks",
                img: "https://images.unsplash.com/photo-1699040309386-11c615ed64d5?auto=format&fit=crop&q=80"
              }
            ].map((course) => (
              <div key={course.id} className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#00685F] transition-colors flex flex-col shadow-lg shadow-[#00685F]/5">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 opacity-90" />
                  <div className="absolute top-4 right-4 bg-[#00524B]/90 backdrop-blur text-[#2D3436] text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
                    {course.level}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-[#2D3436] mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-[#636E72] text-sm mb-6 flex-grow">by {course.instructor} • {course.duration}</p>
                  <Link href={`/courses/${course.id}`} className="bg-[#00524B] hover:bg-white hover:text-[#00685F] text-[#2D3436] w-full py-3 rounded-xl font-medium text-center transition-colors shadow-lg shadow-[#00685F]/20">
                    Enroll Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#2D3436] mb-6">Structured Learning Paths</h2>
            <p className="text-[#636E72] text-lg">
              Follow our curated paths to master specific disciplines within the design industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "UX Designer Path", desc: "Master user psychology, research, and interaction design." },
              { title: "UI Designer Path", desc: "Perfect your visual design, typography, and layout skills." },
              { title: "UX Researcher Path", desc: "Learn to conduct interviews, testing, and synthesize data." }
            ].map((path, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] p-8 rounded-2xl">
                <div className="w-12 h-12 bg-[#00524B]/10 text-[#00685F] rounded-xl flex items-center justify-center mb-6">
                  <MoveRight size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-[#2D3436] mb-3">{path.title}</h3>
                <p className="text-[#636E72] mb-8">{path.desc}</p>
                <div className="space-y-4">
                  {[
                    { level: "Level 1", name: "Foundations" },
                    { level: "Level 2", name: "Intermediate Skills" },
                    { level: "Level 3", name: "Advanced Projects" }
                  ].map((lvl, lIdx) => (
                    <Link href={`/courses/level-${idx}-${lIdx}`} key={lIdx} className="flex items-center w-full gap-4 bg-[#F8F9FA] p-4 rounded-xl border border-[#00685F]/10/50 hover:border-[#00685F] group transition-all">
                      <div className="w-8 h-8 rounded-full bg-[#F8F9FA] group-hover:bg-[#00685F] flex items-center justify-center text-xs font-bold text-[#2D3436] transition-colors">
                        {lIdx + 1}
                      </div>
                      <div>
                        <p className="text-xs text-[#636E72] group-hover:text-[#636E72]/70">{lvl.level}</p>
                        <p className="text-sm font-medium text-[#2D3436]">{lvl.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#00524B] ">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-semibold text-[#2D3436] mb-6">Enterprise UX Services</h2>
              <p className="text-[#636E72] text-lg">
                Partner with our seasoned experts to audit, research, and redesign your digital products for scale.
              </p>
            </div>
            <Link href="/services" className="text-[#2D3436] font-medium flex items-center gap-2 hover:gap-4 transition-all pb-2">
              View all services <MoveRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "UX Audit", desc: "Comprehensive evaluation of your current product's usability." },
              { title: "UX Research", desc: "Deep-dive qualitative and quantitative user research." },
              { title: "UI Design", desc: "Creating stunning, highly functional visual interfaces." },
              { title: "Product Design", desc: "End-to-end digital product creation and strategy." }
            ].map((service, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] p-6 rounded-2xl hover:border-[#00685F] transition-colors group shadow-lg shadow-[#00685F]/5">
                <h3 className="text-xl font-semibold text-[#2D3436] mb-3">{service.title}</h3>
                <p className="text-[#636E72] text-sm mb-6 min-h-[40px]">{service.desc}</p>
                <Link href="/services" className="text-sm font-medium text-[#2D3436] group-hover:text-[#636E72] flex items-center gap-2">
                  Request Service <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community / Trust Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-semibold text-[#2D3436] mb-16">Trusted by 10,000+ Designers</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                text: "The Advanced Wireframing course completely changed how I approach early-stage product design.",
                author: "Alex Rivera",
                role: "Product Designer @ TechCorp"
              },
              {
                text: "Their UX Audit service gave our engineering team exactly the actionable feedback we needed to increase conversion.",
                author: "Samantha Lee",
                role: "VP of Product @ StartupX"
              },
              {
                text: "The UI Design Systems path gave me the confidence to lead our internal design system re-architecture.",
                author: "James Wilson",
                role: "Senior UI Designer"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white border border-[#E5E7EB] p-8 rounded-2xl text-left relative">
                <Star className="text-[#00685F] mb-6" fill="currentColor" size={24} />
                <p className="text-[#636E72] mb-8 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F8F9FA] flex items-center justify-center text-[#636E72] font-bold">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-[#2D3436] font-medium text-sm">{testimonial.author}</h4>
                    <p className="text-[#636E72] text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Mock logos */}
            <div className="text-2xl font-bold font-serif text-[#2D3436]">ACME Corp</div>
            <div className="text-2xl font-bold tracking-tighter text-[#2D3436]">GlobalTech</div>
            <div className="text-2xl font-bold italic text-[#2D3436]">Innovate</div>
            <div className="text-2xl font-bold uppercase text-[#2D3436]">DesignSys</div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 bg-[#00524B] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1735948055457-8d816fb80a87?auto=format&fit=crop&q=80')] opacity-10 mix-blend-overlay object-cover w-full h-full" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-semibold text-[#2D3436] mb-6">Ready to shape the future?</h2>
          <p className="text-[#636E72] text-xl mb-10 max-w-2xl mx-auto">
            Join the most ambitious design community today and start building products that matter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/courses"
              className="bg-white text-[#00685F] px-8 py-4 rounded-full font-medium hover:bg-[#D9F0ED] transition-colors"
            >
              Browse Courses
            </Link>
            <Link href="/dashboard"
              className="bg-white text-[#2D3436] px-8 py-4 rounded-full font-medium hover:bg-[#F8F9FA] transition-colors"
            >
              Join the Platform
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
