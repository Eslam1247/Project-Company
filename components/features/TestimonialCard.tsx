
import { Quote, Star } from 'lucide-react';

interface TestimonialCardProps {
    quote: string;
    author: string;
    role: string;
    company?: string;
    avatarSrc?: string;
}

export function TestimonialCard({ quote, author, role, company, avatarSrc }: TestimonialCardProps) {
    return (
        <div className="group flex flex-col h-full rounded-2xl border border-border p-7 transition-all duration-400 hover:border-brand-500/20 hover:-translate-y-1 hover:shadow-brand bg-card"
        >
            <div className="flex items-start justify-between mb-5">
                <div className="h-9 w-9 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                    <Quote className="h-4 w-4 text-brand-500" />
                </div>
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-3 w-3 text-brand-500 fill-current" />
                    ))}
                </div>
            </div>

            <p className="text-text-secondary text-[15px] leading-relaxed flex-1 mb-7 tracking-tight">
                &ldquo;{quote}&rdquo;
            </p>

            <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="h-9 w-9 rounded-lg border border-border flex items-center justify-center bg-brand-500/10 text-brand-500 font-bold text-sm shrink-0">
                    {author.charAt(0)}
                </div>
                <div>
                    <p className="text-text-primary font-semibold text-sm leading-none">{author}</p>
                    <p className="text-text-muted text-[10px] font-medium mt-1">
                        {role}{company && <span className="text-text-disabled mx-1">·</span>}{company}
                    </p>
                </div>
            </div>
        </div>
    );
}
