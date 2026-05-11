"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight, Download, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { useEffect } from "react";

export function Success() {
  useEffect(() => {
    // Fire confetti on mount
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#00685F', '#00524B', '#D9F0ED', '#ffffff']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#00685F', '#00524B', '#D9F0ED', '#ffffff']
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F8F9FA] flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 w-full text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle size={48} />
        </motion.div>
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-5xl font-semibold text-[#2D3436] mb-6">Payment Successful!</h1>
          <p className="text-xl text-gray-500 mb-10 leading-relaxed">
            Thank you for your purchase. We've sent a receipt to your email. You can now access your course and download your products.
          </p>

          <div className="bg-white border border-[#00685F]/10 rounded-3xl p-8 mb-10 text-left">
            <h3 className="text-lg font-medium text-[#2D3436] mb-6">Order Details (Order #UX-8921)</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between border-b border-[#00685F]/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#00685F]/10 text-[#00685F] rounded-xl flex items-center justify-center">
                    <BookOpen size={20} />
                  </div>
                  <div>
                    <p className="text-[#2D3436] font-medium text-sm">Full Path Level Subscription</p>
                    <p className="text-[#636E72] text-xs">Recurring Monthly Access</p>
                  </div>
                </div>
                <span className="text-[#2D3436] font-medium">$49/mo</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-lg">
              <span className="text-gray-500">Total Paid Today</span>
              <span className="text-[#2D3436] font-bold">$49.00</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard"
              className="bg-white text-zinc-950 px-8 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
              Go to Dashboard <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
