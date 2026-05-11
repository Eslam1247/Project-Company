
"use client";
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItemProps {
    title: string;
    children: React.ReactNode;
    isOpen?: boolean;
    badge?: string;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({ title, children, isOpen: initialOpen = false, badge }) => {
    const [isOpen, setIsOpen] = useState(initialOpen);

    return (
        <div
            className={cn(
                "rounded-2xl overflow-hidden border transition-all duration-300",
                isOpen
                    ? "border-brand-500/20 shadow-medium"
                    : "border-white/[0.05] hover:border-white/[0.08]"
            )}
            style={{ background: "var(--color-card)" }}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-5 flex items-center justify-between text-left group transition-all"
            >
                <div className="flex items-center gap-3">
                    <span className={cn(
                        "text-sm font-bold tracking-tight transition-colors",
                        isOpen ? "text-brand-500" : "text-[#2D3436] group-hover:text-[#2D3436]/80"
                    )}>
                        {title}
                    </span>
                    {badge && (
                        <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-white/[0.06]"
                            style={{ background: "var(--color-surface)" }}
                        >
                            {badge}
                        </span>
                    )}
                </div>
                <ChevronDown className={cn(
                    "h-4 w-4 transition-all duration-300 shrink-0",
                    isOpen
                        ? "text-brand-500 rotate-180"
                        : "text-text-muted group-hover:text-[#2D3436]"
                )} />
            </button>
            <div className={cn(
                "transition-all duration-300 ease-in-out overflow-hidden",
                isOpen ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
            )}>
                <div className="px-6 pb-5 text-sm text-text-secondary leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );
};

export const Accordion: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
    return <div className={cn("space-y-3", className)}>{children}</div>;
};
