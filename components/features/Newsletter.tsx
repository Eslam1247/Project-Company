
"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CheckCircle2, Sparkles, Mail, ArrowRight, Zap } from 'lucide-react';

export const Newsletter = () => {
    const [email, setEmail] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSuccess(true);
        }
    };

    if (isSuccess) {
        return (
            <div className="rounded-2xl p-12 lg:p-20 text-center space-y-8 animate-scale-in relative overflow-hidden"
                style={{ background: "var(--color-card)", border: "1px solid var(--color-border)" }}
            >
                <div className="absolute inset-0 bg-emerald-500/5" />
                <div className="relative z-10 space-y-5">
                    <div className="h-16 w-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto border border-emerald-500/20 shadow-brand-emerald">
                        <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-text-primary tracking-tight">You&apos;re <span className="text-emerald-500">subscribed!</span></h3>
                    <p className="text-text-secondary text-sm max-w-sm mx-auto">
                        Your first design insight arrives this Tuesday at 09:00 EST.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-2xl p-10 md:p-16 lg:p-20 relative overflow-hidden group shadow-strong bg-card-premium border border-border"
        >
            {/* Glow effects */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-500/8 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 group-hover:bg-brand-500/12 transition-colors" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-500/5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3" />

            <div className="relative z-10 grid lg:grid-cols-[1fr,420px] gap-12 lg:gap-20 items-center">
                <div className="space-y-8">
                    <div className="space-y-5">
                        <span className="section-label inline-flex gap-2">
                            <Sparkles className="h-3 w-3 fill-current" />
                            Weekly Newsletter
                        </span>
                        <h2 className="heading-2 text-text-primary">
                            Design insights,<br /> <span className="text-gradient-pink">delivered weekly.</span>
                        </h2>
                        <p className="text-text-secondary text-base leading-relaxed max-w-md">
                            Join 50,000+ designers receiving actionable UX strategies and design system insights.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-6 items-center">
                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-surface border border-border flex items-center justify-center text-brand-500">
                                <Zap className="h-4 w-4 fill-current" />
                            </div>
                            <span className="text-xs font-medium text-text-muted">Actionable</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="h-9 w-9 rounded-lg bg-surface border border-border flex items-center justify-center text-blue-500">
                                <Mail className="h-4 w-4" />
                            </div>
                            <span className="text-xs font-medium text-text-muted">No spam</span>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-brand-500/15 to-blue-500/10 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                    <div className="relative bg-card p-8 rounded-2xl border border-border space-y-6">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                type="email"
                                label="Email Address"
                                placeholder="you@company.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="h-13"
                            />
                            <Button
                                type="submit"
                                size="lg"
                                className="h-13 rounded-xl w-full font-semibold group shadow-brand"
                            >
                                <span className="flex items-center gap-2">
                                    Subscribe
                                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Button>
                        </form>
                        <p className="text-center text-[10px] text-text-disabled font-medium">
                            Privacy-first · Unsubscribe anytime
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
