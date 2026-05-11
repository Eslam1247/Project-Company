"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Calendar, Link2, BookOpen, ArrowRight, ArrowUpRight, Twitter, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { articles } from "./Blog";

const categoryColors: Record<string, string> = {
  "Design Strategy": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "Visual Design": "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "Research": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Accessibility": "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export function BlogPost() {
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const article = articles.find(a => a.id === Number(id));
  const related = articles.filter(a => a.id !== Number(id)).slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!article) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#636E72] mb-4">Article not found.</p>
          <Link href="/blog" className="text-[#00685F] hover:text-[#2D3436] transition-colors">← Back to Journal</Link>
        </div>
      </div>
    );
  }

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      if (line.startsWith("## ")) {
        return (
          <h2 key={i} className="text-2xl md:text-3xl font-bold text-[#2D3436] mt-14 mb-6 leading-tight">
            {line.replace("## ", "")}
          </h2>
        );
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <p key={i} className="font-semibold text-[#2D3436] mt-8 mb-3 text-lg">
            {line.replace(/\*\*/g, "")}
          </p>
        );
      }
      if (line.startsWith("- ")) {
        return (
          <li key={i} className="text-gray-600 leading-relaxed ml-6 mb-2 list-disc marker:text-[#00685F]">
            {line.replace("- ", "")}
          </li>
        );
      }
      if (line.trim() === "") return null;
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <p key={i} className="text-gray-600 leading-[1.9] mb-0 text-lg">
          {parts.map((part, j) =>
            part.startsWith("**") && part.endsWith("**")
              ? <strong key={j} className="text-[#2D3436] font-semibold">{part.replace(/\*\*/g, "")}</strong>
              : part
          )}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-50">

      {/* ── CINEMATIC HERO ─────────────────────────────── */}
      <div className="relative">
        {/* Full-bleed image */}
        <div className="relative h-[70vh] min-h-[500px] max-h-[700px]">
          <img
            src={article.img}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays for maximum drama */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-zinc-950/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/30 to-transparent" />
        </div>

        {/* Back button — overlaid */}
        <div className="absolute top-28 left-0 right-0 z-10">
          <div className="max-w-5xl mx-auto px-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#2D3436] transition-colors text-sm bg-[#F8F9FA]/50 backdrop-blur-sm px-4 py-2 rounded-full border border-[#00685F]/10/50"
            >
              <ArrowLeft size={14} /> Back to Journal
            </Link>
          </div>
        </div>

        {/* Hero content — sits over gradient */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-5xl mx-auto px-6 pb-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Category + meta bar */}
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[article.category] ?? "bg-[#F8F9FA] text-gray-500 border-[#00685F]/10"}`}>
                  {article.category}
                </span>
                <span className="text-[#636E72] text-xs flex items-center gap-1.5">
                  <Calendar size={12} /> {article.date}
                </span>
                <span className="text-[#636E72] text-xs flex items-center gap-1.5">
                  <Clock size={12} /> {article.readTime}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-[#2D3436] leading-[1.05] mb-8 max-w-4xl tracking-tight">
                {article.title}
              </h1>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#00685F]/10 bg-[#F8F9FA] flex items-center justify-center flex-shrink-0">
                  {article.authorAvatar ? (
                    <img src={article.authorAvatar} alt={article.author} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[#2D3436] font-bold text-sm">{article.author.charAt(0)}</span>
                  )}
                </div>
                <div>
                  <p className="text-[#2D3436] text-sm font-semibold">{article.author}</p>
                  <p className="text-[#636E72] text-xs">{article.authorRole}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── ARTICLE BODY ───────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_56px] gap-12 items-start">

          {/* Main text column */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Lead paragraph */}
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed mb-12 pb-12 border-b border-[#00685F]/10 font-light">
              {article.excerpt}
            </p>

            {/* Body */}
            <div className="space-y-5 text-base">
              {renderContent(article.content)}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-16 pt-10 border-t border-[#00685F]/10">
              {[article.category, "UX Design", "Product Design"].map(tag => (
                <span
                  key={tag}
                  className="bg-white border border-[#00685F]/10 text-[#636E72] text-xs px-3 py-1.5 rounded-full hover:border-[#00685F]/10 hover:text-gray-600 transition-colors cursor-default"
                >
                  #{tag.toLowerCase().replace(/ /g, "")}
                </span>
              ))}
            </div>

            {/* Author bio card */}
            <div className="mt-12 bg-white0 border border-[#00685F]/10 rounded-3xl p-8 flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#00685F]/10 bg-[#F8F9FA] flex items-center justify-center flex-shrink-0">
                {article.authorAvatar ? (
                  <img src={article.authorAvatar} alt={article.author} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-[#2D3436] font-bold text-xl">{article.author.charAt(0)}</span>
                )}
              </div>
              <div>
                <p className="text-[#2D3436] font-semibold text-lg">{article.author}</p>
                <p className="text-[#00685F] text-sm mb-3 font-medium">{article.authorRole}</p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  A senior design practitioner and educator at UX Talkabout. Focused on bridging the gap between design theory and real-world product development.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Sticky share sidebar */}
          <div className="hidden lg:flex flex-col items-center gap-3 sticky top-32">
            <p className="text-zinc-700 text-[10px] uppercase tracking-widest -rotate-90 mb-4 whitespace-nowrap">Share</p>
            <button
              onClick={handleCopyLink}
              title="Copy link"
              className="w-10 h-10 rounded-full bg-white border border-[#00685F]/10 flex items-center justify-center text-[#636E72] hover:text-[#2D3436] hover:border-[#00685F]/50 transition-all"
            >
              {copied
                ? <span className="text-[10px] font-bold text-[#00685F]">✓</span>
                : <Link2 size={14} />
              }
            </button>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white border border-[#00685F]/10 flex items-center justify-center text-[#636E72] hover:text-[#2D3436] hover:border-[#00685F]/10 transition-all"
            >
              <Twitter size={14} />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white border border-[#00685F]/10 flex items-center justify-center text-[#636E72] hover:text-[#2D3436] hover:border-[#00685F]/10 transition-all"
            >
              <Linkedin size={14} />
            </a>
          </div>
        </div>

        {/* Mobile share */}
        <div className="flex lg:hidden items-center gap-3 mt-8 pt-8 border-t border-[#00685F]/10">
          <span className="text-[#636E72] text-sm">Share:</span>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 bg-white border border-[#00685F]/10 text-gray-500 hover:text-[#2D3436] px-4 py-2 rounded-full text-sm transition-all"
          >
            <Link2 size={14} /> {copied ? "Copied!" : "Copy link"}
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-white border border-[#00685F]/10 text-gray-500 hover:text-[#2D3436] px-4 py-2 rounded-full text-sm transition-all"
          >
            <Twitter size={14} /> Tweet
          </a>
        </div>

        {/* ── RELATED ARTICLES ─────────────────────────── */}
        <div className="mt-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-zinc-600 text-xs uppercase tracking-[0.25em]">Continue Reading</span>
            <div className="h-px flex-1 bg-white" />
            <Link href="/blog" className="text-[#636E72] hover:text-[#2D3436] flex items-center gap-2 text-xs transition-colors">
              View all <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map(rel => (
              <Link
                key={rel.id}
                href={`/blog/${rel.id}`}
                className="group block bg-white/30 border border-[#00685F]/10 rounded-2xl overflow-hidden hover:border-[#00685F]/10 transition-all duration-400"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={rel.img}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${categoryColors[rel.category] ?? "bg-[#F8F9FA] text-[#636E72] border-[#00685F]/10"}`}>
                    {rel.category}
                  </span>
                  <h3 className="text-[#2D3436] font-semibold mt-3 mb-1 group-hover:text-gray-600 transition-colors line-clamp-2 text-sm leading-snug">
                    {rel.title}
                  </h3>
                  <p className="text-zinc-600 text-xs mt-2 flex items-center gap-1">
                    <Clock size={11} /> {rel.readTime}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── BOTTOM CTA ───────────────────────────────── */}
        <div className="mt-20 relative rounded-3xl border border-[#00685F]/10 overflow-hidden bg-white/30 p-12 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#00685F]/8 blur-[70px] rounded-full" />
          </div>
          <div className="relative z-10">
            <BookOpen size={28} className="text-[#00685F] mx-auto mb-5" />
            <h3 className="text-2xl font-bold text-[#2D3436] mb-3">Want to go deeper?</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              Explore structured learning paths that take you from foundations to senior designer level.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-[#00685F] hover:bg-white text-[#2D3436] px-7 py-3.5 rounded-full font-medium transition-all shadow-lg shadow-[#00685F]/20"
            >
              Browse Courses <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
