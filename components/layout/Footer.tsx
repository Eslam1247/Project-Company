
import Link from 'next/link';
import { Twitter, Linkedin, Instagram, Youtube, ArrowUpRight, Zap } from 'lucide-react';

const Footer = () => {
    const year = new Date().getFullYear();

    const cols = [
        {
            title: "Academy",
            links: [
                { label: "Courses", href: "/courses" },
                { label: "Services", href: "/services" },
                { label: "Mentorship", href: "/services" },
                { label: "Workshops", href: "/services" },
            ],
        },
        {
            title: "Company",
            links: [
                { label: "About", href: "/about" },
                { label: "Blog", href: "/blog" },
                { label: "Contact", href: "/contact" },
                { label: "Careers", href: "/about" },
            ],
        },
        {
            title: "Legal",
            links: [
                { label: "Privacy", href: "/privacy" },
                { label: "Terms", href: "/terms" },
                { label: "Cookies", href: "/cookies" },
                { label: "Sitemap", href: "/sitemap" },
            ],
        },
    ];

    const socials = [
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Youtube, href: "#", label: "YouTube" },
    ];

    return (
        <footer className="relative border-t border-border pt-20 pb-10 px-6 bg-surface"
        >
            {/* Top glow line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

            <div className="container-width">
                {/* Main grid */}
                <div className="grid grid-cols-2 md:grid-cols-12 gap-12 md:gap-8 mb-16">

                    {/* Brand col */}
                    <div className="col-span-2 md:col-span-4 space-y-7">
                        <Link href="/" className="inline-flex items-center gap-2.5 group">
                            <div className="h-8 w-8 rounded-lg bg-brand-500 flex items-center justify-center group-hover:shadow-brand transition-shadow">
                                <Zap className="h-4 w-4 text-[#2D3436] fill-current" />
                            </div>
                            <span className="text-base font-bold tracking-tight text-text-primary group-hover:text-brand-500 transition-colors">
                                UX Talk <span className="text-brand-500">About</span>
                            </span>
                        </Link>

                        <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                            The elite academy for Arab designers. Turning passion into high-impact careers through world-class mentorship.
                        </p>

                        {/* Newsletter mini */}
                        <div className="space-y-3">
                            <p className="text-[10px] font-semibold text-text-disabled uppercase tracking-wider">Weekly dispatch</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 h-10 bg-card border border-border rounded-lg px-3 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all"
                                />
                                <button className="h-10 px-4 rounded-lg bg-brand-500 text-[#2D3436] text-xs font-semibold hover:bg-brand-600 transition-all shadow-brand">
                                    Join
                                </button>
                            </div>
                            <p className="text-[9px] text-text-disabled">2k+ designers. No spam.</p>
                        </div>

                        {/* Socials */}
                        <div className="flex gap-2.5">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="h-9 w-9 rounded-lg border border-border flex items-center justify-center text-text-muted hover:text-brand-500 hover:border-brand-500 hover:bg-brand-500/5 transition-all bg-card"
                                >
                                    <Icon className="h-3.5 w-3.5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block md:col-span-1" />

                    {/* Link columns */}
                    {cols.map((col) => (
                        <div key={col.title} className="md:col-span-2 space-y-5">
                            <h3 className="text-xs font-semibold text-text-primary">{col.title}</h3>
                            <ul className="space-y-3">
                                {col.links.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link
                                            href={href}
                                            className="group inline-flex items-center gap-1 text-text-muted hover:text-text-primary text-sm font-medium transition-colors"
                                        >
                                            {label}
                                            <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 translate-x-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-text-disabled font-medium">
                    <p>© {year} UX Talk About Academy. All rights reserved.</p>
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span>All systems operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
