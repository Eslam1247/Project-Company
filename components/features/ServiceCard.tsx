
import { LucideIcon, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    outcomes: string[];
    className?: string;
}

export function ServiceCard({ icon: Icon, title, description, outcomes, className }: ServiceCardProps) {
    return (
        <div className={cn(
            "group flex flex-col h-full rounded-2xl border border-border p-8 md:p-10 transition-all duration-400 bg-surface/30 backdrop-blur-sm card-hover",
            className
        )}
        >
            {/* Icon */}
            <div className="relative mb-10">
                <div className="h-14 w-14 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-500 transition-all duration-400 group-hover:scale-110 group-hover:shadow-brand group-hover:bg-primary-500 group-hover:text-[#2D3436] group-hover:border-primary-500">
                    <Icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
            </div>

            {/* Content Segment */}
            <div className="flex flex-col flex-1">
                <h3 className="heading-5 mb-3 group-hover:text-primary-500 transition-colors">
                    {title}
                </h3>

                <p className="body-small mb-10 flex-1">
                    {description}
                </p>

                {/* Outcomes / Features */}
                <div className="space-y-4 pt-8 border-t border-border">
                    <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
                        Expected Outcomes
                    </p>
                    <div className="space-y-3">
                        {outcomes.map((outcome, i) => (
                            <div key={i} className="flex items-start gap-3 group/item">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-primary-500/60 group-hover/item:text-primary-500 transition-colors shrink-0" />
                                <span className="text-xs font-medium text-text-secondary group-hover/item:text-text-primary transition-colors">
                                    {outcome}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10">
                    <button className="flex items-center gap-2 text-xs font-bold text-primary-500 group/btn transition-all hover:gap-3">
                        Explore Methodology
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
