"use client";

import Link from "next/link";
import { ArrowRight, Clock, ArrowUpRight, Tag } from "lucide-react";
import { motion } from "motion/react";

export const articles = [
  {
    id: 1,
    title: "The Future of AI in User Experience Design",
    author: "Sarah Jenkins",
    authorRole: "Principal Designer",
    authorAvatar: "https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80",
    date: "Oct 12, 2025",
    readTime: "8 min read",
    category: "Design Strategy",
    excerpt: "Exploring how generative AI will shape the way designers create prototypes and conduct user research in the next decade.",
    content: "## The Shift in Paradigms\nGenerative AI is not just a tool; it's a co-pilot. In the coming years, we will see a shift from manual pixel pushing to high-level intent-based design.\n\n**The Role of Prompt Engineering**\nDesigners will need to master the art of directing AI agents to explore vast design spaces rapidly.",
    img: "https://images.unsplash.com/photo-1735948055457-8d816fb80a87?auto=format&fit=crop&q=80",
    featured: true
  },
  {
    id: 2,
    title: "Mastering Typography Hierarchies in Complex UIs",
    author: "Emma Watson",
    authorRole: "Senior UI Engineer",
    authorAvatar: "",
    date: "Oct 05, 2025",
    readTime: "6 min read",
    category: "Visual Design",
    excerpt: "A deep dive into establishing robust typography systems that scale across enterprise applications without losing their aesthetic appeal.",
    content: "## Systemic Typography\nWhen building for scale, your type system must be predictable and mathematical.",
    img: "https://images.unsplash.com/photo-1699040309386-11c615ed64d5?auto=format&fit=crop&q=80",
    featured: false
  },
  {
    id: 3,
    title: "How to Conduct Guerrilla Usability Testing",
    author: "Michael Chen",
    authorRole: "UX Research Lead",
    authorAvatar: "",
    date: "Sep 28, 2025",
    readTime: "5 min read",
    category: "Research",
    excerpt: "A step-by-step guide to testing your prototypes fast and effectively when you have zero budget and tight deadlines.",
    content: "## Testing on a Dime\nYou don't need a lab to get valid data. Coffee shops and public squares are your new research facilities.",
    img: "https://images.unsplash.com/photo-1582601231162-132ca60713d6?auto=format&fit=crop&q=80",
    featured: false
  },
  {
    id: 4,
    title: "Designing for Accessibility: Beyond Contrast Ratios",
    author: "Dr. Alan Grant",
    authorRole: "Accessibility Consultant",
    authorAvatar: "",
    date: "Sep 20, 2025",
    readTime: "10 min read",
    category: "Accessibility",
    excerpt: "Contrast is just the beginning. Discover cognitive accessibility, motor-impairment accommodations, and neurodivergent design principles.",
    content: "## Inclusive by Design\nAccessibility is not a checklist; it's a fundamental human right in the digital space.",
    img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80",
    featured: false
  }
];

const categoryColors: Record<string, string> = {
  "Design Strategy": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "Visual Design": "bg-sky-500/10 text-sky-400 border-sky-500/20",
  "Research": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "Accessibility": "bg-amber-500/10 text-amber-400 border-amber-500/20",
};

export function Blog() {
  const featured = articles.find(a => a.featured);
  const regular = articles.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-50">

      {/* ── HERO ─────────────────────────────────────── */}
      <div className="relative pt-32 pb-24 overflow-hidden">
        {/* Background radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00524B]/8 blur-[100px] rounded-full" />
        </div>
        {/* Decorative top rule */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-[#F8F9FA]" />
            <span className="text-zinc-600 text-xs uppercase tracking-[0.3em] font-medium">UX Talkabout</span>
            <div className="h-px flex-1 bg-[#F8F9FA]" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-[#00524B]" />
              <span className="text-[#00685F] text-sm font-semibold uppercase tracking-widest">Design Journal</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-[#2D3436] leading-[0.95] tracking-tight mb-8">
              Ideas that
              <br />
              <span className="text-[#636E72]">shape craft.</span>
            </h1>
            <p className="text-xl text-[#636E72] max-w-xl leading-relaxed">
              Essays and insights at the intersection of product design, research, and the future of the field.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── FEATURED ARTICLE ─────────────────────────── */}
      {featured && (
        <div className="max-w-7xl mx-auto px-6 mb-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-zinc-600 text-xs uppercase tracking-[0.25em]">Featured</span>
            <div className="h-px flex-1 bg-white" />
          </div>

          <Link href={`/blog/${featured.id}`} className="group block">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-2xl overflow-hidden border border-[#00685F]/10 hover:border-[#00685F]/10 transition-all duration-500 bg-white/30"
            >
              {/* Image — 3/5 */}
              <div className="lg:col-span-3 relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                <img
                  src={featured.img}
                  alt={featured.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                  style={{ minHeight: "400px" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/40" />
              </div>

              {/* Content — 2/5 */}
              <div className="lg:col-span-2 flex flex-col justify-between p-10 lg:p-12">
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${categoryColors[featured.category] ?? "bg-[#F8F9FA] text-[#636E72] border-[#00685F]/10"}`}>
                      {featured.category}
                    </span>
                    <span className="text-zinc-600 text-xs flex items-center gap-1">
                      <Clock size={12} /> {featured.readTime}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] leading-tight mb-6 group-hover:text-zinc-200 transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-[#636E72] leading-relaxed text-base">
                    {featured.excerpt}
                  </p>
                </div>

                <div className="mt-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F8F9FA] overflow-hidden border border-[#00685F]/10 flex items-center justify-center">
                      {featured.authorAvatar ? (
                        <img src={featured.authorAvatar} alt={featured.author} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-[#2D3436] font-bold text-xs">{featured.author.charAt(0)}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-[#2D3436] text-sm font-medium">{featured.author}</p>
                      <p className="text-zinc-600 text-xs">{featured.date}</p>
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-full border border-[#00685F]/10 flex items-center justify-center group-hover:bg-[#00685F] group-hover:border-[#00685F] transition-all duration-300">
                    <ArrowUpRight size={16} className="text-[#636E72] group-hover:text-[#2D3436] transition-colors duration-300" />
                  </div>
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      )}

      {/* ── ARTICLE GRID ─────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center gap-4 mb-10">
          <span className="text-zinc-600 text-xs uppercase tracking-[0.25em]">Latest Articles</span>
          <div className="h-px flex-1 bg-white" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regular.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
            >
              <Link href={`/blog/${article.id}`} className="group block h-full">
                <div className="h-full flex flex-col rounded-2xl border border-[#00685F]/10 hover:border-[#00685F]/40 transition-all duration-400 overflow-hidden bg-white/20 hover:bg-white0">
                  {/* Image */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Category badge overlaid */}
                    <div className="absolute top-3 left-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${categoryColors[article.category] ?? "bg-[#F8F9FA]/80 text-[#636E72] border-[#00685F]/10"}`}>
                        {article.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-center gap-3 text-zinc-600 text-xs mb-4">
                      <Clock size={12} />
                      <span>{article.readTime}</span>
                      <span>·</span>
                      <span>{article.date}</span>
                    </div>

                    <h3 className="text-[#2D3436] font-bold text-xl leading-snug mb-3 group-hover:text-zinc-200 transition-colors line-clamp-2 flex-1">
                      {article.title}
                    </h3>

                    <p className="text-[#636E72] text-sm leading-relaxed line-clamp-2 mb-6">
                      {article.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-[#00685F]/10/60 mt-auto">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-[#F8F9FA] flex items-center justify-center text-xs font-bold text-[#2D3436] border border-[#00685F]/10">
                          {article.author.charAt(0)}
                        </div>
                        <span className="text-[#636E72] text-xs">{article.author}</span>
                      </div>
                      <ArrowUpRight
                        size={15}
                        className="text-gray-200 group-hover:text-[#00685F] transition-colors duration-300"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER CTA ───────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="relative rounded-2xl border border-[#00685F]/10 overflow-hidden bg-white/40 p-12 md:p-16 text-center">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#00524B]/8 blur-[80px] rounded-full" />
          </div>
          <div className="relative z-10">
            <span className="text-[#00685F] text-xs font-bold uppercase tracking-widest mb-4 block">Newsletter</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#2D3436] mb-4">
              Stay ahead of the curve
            </h2>
            <p className="text-[#636E72] mb-8 max-w-md mx-auto">
              Get weekly articles on design, research, and career growth delivered to your inbox.
            </p>
            <form className="flex gap-3 max-w-sm mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-sm text-[#2D3436] placeholder-zinc-600 focus:outline-none focus:border-[#00685F]/50 transition-colors"
              />
              <button
                type="submit"
                className="bg-[#00524B] hover:bg-white text-zinc-50 px-5 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
              >
                Subscribe <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
