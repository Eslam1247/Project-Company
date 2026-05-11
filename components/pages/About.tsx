"use client";

import Link from "next/link";
import { ArrowRight, Users, BookOpen, Award, Globe, Heart, Lightbulb, Target, Zap, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const team = [
  {
    name: "Sarah Jenkins",
    role: "Co-Founder & Head of UX Education",
    bio: "15 years designing at Google, Airbnb, and Spotify. Passionate about making world-class design education accessible to everyone.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    tag: "Google · Airbnb · Spotify"
  },
  {
    name: "Michael Chen",
    role: "Co-Founder & Head of Research",
    bio: "UX Research Lead at Meta for 8 years. Believes that research is the highest-leverage skill a designer can develop.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    tag: "Meta · LinkedIn · Twitter"
  },
  {
    name: "Emma Park",
    role: "Head of Curriculum & Faculty",
    bio: "Former Head of Design at Stripe. Built design education programs used by over 200 product teams worldwide.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    tag: "Stripe · Figma · Notion"
  }
];

const values = [
  {
    icon: Target,
    title: "Depth over breadth",
    desc: "We build courses that go deep — not shallow overviews, but the kind of mastery that transforms how you think about design problems."
  },
  {
    icon: Lightbulb,
    title: "Practice-first learning",
    desc: "Every concept is taught through real projects. We believe you learn design by designing, not by watching someone else design."
  },
  {
    icon: Heart,
    title: "Empathy as craft",
    desc: "Empathy isn't just a UX buzzword here. It's the operating principle behind how we teach, how we design our platform, and how we treat our community."
  },
  {
    icon: Globe,
    title: "Globally accessible",
    desc: "World-class design education shouldn't require geography or wealth. Our mission is radical accessibility — for every ambitious designer, everywhere."
  },
  {
    icon: Zap,
    title: "Senior-level standards",
    desc: "We don't teach to the lowest common denominator. We hold our students to the standard of the best senior designers we know — because we know you can get there."
  },
  {
    icon: Users,
    title: "Community-powered",
    desc: "The best design growth happens in community. Peer critique, collaborative projects, and a network of designers who push each other forward."
  }
];

const stats = [
  { value: "15k+", label: "Active Students" },
  { value: "60+", label: "Expert Courses" },
  { value: "4", label: "Learning Paths" },
  { value: "94%", label: "Career Advancement" },
  { value: "32", label: "Countries" },
  { value: "4.9★", label: "Average Rating" }
];

export function About() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#2D3436]">

      {/* ── HERO SECTION ─────────────────────────────── */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-white border-b border-[#E5E7EB]">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D9F0ED]/40 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#00524B]/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D9F0ED] text-[#00685F] text-sm font-bold uppercase tracking-widest mb-8 border border-[#00685F]/10">
                <Sparkles size={14} />
                Our Mission
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-[#2D3436] tracking-tight leading-[1.05] mb-8" style={{ fontFamily: "var(--font-heading)" }}>
                Redefining how the world <br />
                <span className="text-[#00685F]">learns design.</span>
              </h1>
              <p className="text-[#636E72] text-xl leading-relaxed max-w-lg">
                UX Talkabout is a premium educational platform built by senior practitioners from top tech companies. We bridge the gap between design theory and industry reality.
              </p>

              <div className="mt-12 flex flex-wrap gap-4">
                <Link href="/courses" className="bg-[#00685F] text-[#2D3436] px-8 py-4 rounded-2xl font-bold hover:bg-white transition-all shadow-lg shadow-[#00685F]/20">
                  Browse Courses
                </Link>
                <Link href="/services" className="bg-white border border-[#E5E7EB] text-[#2D3436] px-8 py-4 rounded-2xl font-bold hover:border-[#00685F] hover:text-[#00685F] transition-all">
                  Our Services
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-[40px] overflow-hidden aspect-[4/3] border border-[#E5E7EB] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071823991-b1ae5e6a3048?auto=format&fit=crop&q=80&w=1200"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#D7093D]/20 to-transparent" />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-10 -left-10 bg-white border border-[#E5E7EB] rounded-2xl p-8 shadow-2xl hidden md:block">
                <p className="text-4xl font-bold text-[#00685F] mb-1">2019</p>
                <p className="text-[#636E72] font-medium uppercase tracking-widest text-xs">Platform Founded</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS SECTION ────────────────────────────── */}
      <section className="py-20 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="text-center p-6 rounded-2xl hover:bg-[#F8F9FA] transition-colors group"
              >
                <p className="text-3xl font-bold text-[#2D3436] mb-1 group-hover:text-[#00685F] transition-colors">{stat.value}</p>
                <p className="text-[#636E72] text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORY SECTION ────────────────────────────── */}
      <section className="py-32 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div>
              <span className="text-[#00685F] text-sm font-bold uppercase tracking-widest mb-6 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2D3436] mb-10 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
                Born from the gaps in <br className="hidden md:block" /> traditional education.
              </h2>
              <div className="aspect-video rounded-[32px] overflow-hidden border border-[#E5E7EB] shadow-lg shadow-[#00685F]/5 relative group">
                <img
                  src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
                  alt="Workshops"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-[#00524B]/10 group-hover:bg-transparent transition-all" />
              </div>
            </div>
            <div className="space-y-8 text-[#636E72] text-lg leading-relaxed pt-12">
              <p>
                When our co-founders were hiring designers at Google, Meta, and Stripe, they noticed a troubling pattern: graduates could push pixels, but they couldn't solve business problems or navigate complex product systems.
              </p>
              <p>
                Traditional schools were teaching tools, not thinking. They were teaching aesthetics, not impact. We decided to fix that.
              </p>
              <p>
                UX Talkabout started as a series of intimate workshops in San Francisco. We stripped away the fluff and focused on the high-leverage skills that actually get you hired and promoted: user psychology, systems thinking, and data-driven research.
              </p>
              <p className="text-[#2D3436] font-bold">
                Today, we're a global community of 15,000+ designers. We don't just teach UX; we help you build a career that matters.
              </p>
              <div className="pt-8">
                <Link href="/blog" className="inline-flex items-center gap-2 text-[#00685F] font-bold group">
                  Read our full manifesto <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES SECTION ───────────────────────────── */}
      <section className="py-32 bg-white border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[#00685F] text-sm font-bold uppercase tracking-widest mb-4 block">Core Principles</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D3436]" style={{ fontFamily: "var(--font-heading)" }}>The UX Talkabout Way</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-[#F8F9FA] border border-[#E5E7EB] rounded-[32px] p-10 hover:border-[#00685F]/10 hover:shadow-lg shadow-[#00685F]/5 hover:shadow-[#00685F]/5 transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#D9F0ED] text-[#00685F] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-[#2D3436] mb-4" style={{ fontFamily: "var(--font-heading)" }}>{val.title}</h3>
                  <p className="text-[#636E72] leading-relaxed">{val.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TEAM SECTION ─────────────────────────────── */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-[#00685F] text-sm font-bold uppercase tracking-widest mb-4 block">The Faculty</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D3436] mb-6" style={{ fontFamily: "var(--font-heading)" }}>Expertise you can trust.</h2>
            <p className="text-[#636E72] text-lg max-w-2xl mx-auto">
              Our instructors are senior designers, researchers, and leaders currently active at the world's most innovative product companies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative rounded-[40px] overflow-hidden aspect-[4/5] mb-8 border border-[#E5E7EB] shadow-lg group-hover:shadow-2xl transition-all duration-500">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="bg-white/90 backdrop-blur text-[#00685F] text-[10px] font-bold uppercase tracking-wider px-4 py-2 rounded-full shadow-lg">
                      {member.tag}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-[#2D3436] mb-2" style={{ fontFamily: "var(--font-heading)" }}>{member.name}</h3>
                <p className="text-[#00685F] font-bold text-sm mb-4 uppercase tracking-wider">{member.role}</p>
                <p className="text-[#636E72] leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ALUMNI SECTION ───────────────────────────── */}
      <section className="py-24 bg-[#F8F9FA] border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#636E72] text-xs font-bold uppercase tracking-[0.3em] mb-4">Our Alumni Lead Teams At</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-1000">
            {["Google", "Stripe", "Figma", "Airbnb", "Notion", "Apple"].map(brand => (
              <span key={brand} className="text-2xl font-bold text-[#2D3436]">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────── */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-[#D9F0ED] rounded-full blur-[140px] -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold text-[#2D3436] mb-8 tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Ready to build <br />
            <span className="text-[#00685F]">something meaningful?</span>
          </h2>
          <p className="text-[#636E72] text-xl mb-12 max-w-2xl mx-auto">
            Join the most ambitious design community today and start mastering the skills of the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup" className="bg-[#00685F] text-[#2D3436] px-10 py-5 rounded-2xl font-bold hover:bg-white transition-all shadow-lg shadow-[#00685F]/5 shadow-[#00685F]/20 flex items-center justify-center gap-2">
              Get Started for Free <ArrowRight size={20} />
            </Link>
            <Link href="/courses" className="bg-white border border-[#E5E7EB] text-[#2D3436] px-10 py-5 rounded-2xl font-bold hover:border-[#00685F] hover:text-[#00685F] transition-all">
              View Learning Paths
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
