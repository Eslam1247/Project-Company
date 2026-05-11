
import React from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
    fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', href, fullWidth, children, ...props }, ref) => {
        const baseStyles = "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base disabled:opacity-50 disabled:pointer-events-none";

        const variants = {
            primary: "bg-brand-500 text-[#2D3436] hover:bg-brand-600 shadow-brand hover:shadow-brand-lg hover:-translate-y-0.5 focus:ring-brand-500",
            secondary: "bg-surface text-[#2D3436] border border-border hover:bg-card-hover hover:border-border-md focus:ring-white/20",
            outline: "border border-border bg-transparent hover:border-brand-500 text-[#2D3436] hover:text-brand-500 focus:ring-brand-500",
            ghost: "bg-transparent hover:bg-white/[0.05] text-text-secondary hover:text-[#2D3436] focus:ring-white/10",
            white: "bg-white text-gray-950 hover:bg-gray-100 focus:ring-white/30",
        };

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-11 px-5 text-sm",
            lg: "h-13 px-8 text-base",
        };

        const classes = cn(
            baseStyles,
            variants[variant],
            sizes[size],
            fullWidth && "w-full",
            className
        );

        if (href) {
            return (
                <Link href={href} className={classes}>
                    {children}
                </Link>
            );
        }

        return (
            <button ref={ref} className={classes} {...props}>
                {children}
            </button>
        );