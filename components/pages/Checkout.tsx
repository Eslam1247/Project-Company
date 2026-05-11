"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, CreditCard, MoveLeft, Lock, BookOpen } from "lucide-react";
import { useState } from "react";

export function Checkout() {
  const navigate = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  // Mock total for subscription
  const total = 49;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate network request
    setTimeout(() => {
      navigate.push("/success");
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F8F9FA]">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/courses" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#2D3436] transition-colors mb-8 text-sm font-medium">
          <MoveLeft size={16} /> Back to Courses
        </Link>
        
        <h1 className="text-3xl md:text-4xl font-semibold text-[#2D3436] mb-10">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Checkout Form */}
          <div className="flex-[2]">
            <form onSubmit={handleCheckout} className="space-y-10">
              
              {/* Account Information */}
              <section className="bg-white border border-[#00685F]/10 p-6 md:p-8 rounded-3xl">
                <h2 className="text-xl font-semibold text-[#2D3436] mb-6">Account Information</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">First Name</label>
                      <input required type="text" className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors" placeholder="Alex" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Last Name</label>
                      <input required type="text" className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors" placeholder="Designer" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors" placeholder="alex@example.com" />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section className="bg-white border border-[#00685F]/10 p-6 md:p-8 rounded-3xl">
                <h2 className="text-xl font-semibold text-[#2D3436] mb-6">Payment Method</h2>
                
                {/* Tabs */}
                <div className="flex gap-4 mb-6">
                  <button type="button" className="flex-1 bg-[#00685F]/10 border border-[#00685F] text-[#636E72] py-3 rounded-xl flex items-center justify-center gap-2 font-medium">
                    <CreditCard size={18} /> Credit Card
                  </button>
                  <button type="button" className="flex-1 bg-[#F8F9FA] border border-[#00685F]/10 text-gray-500 py-3 rounded-xl flex items-center justify-center gap-2 font-medium hover:text-[#2D3436] transition-colors">
                    PayPal
                  </button>
                </div>

                {/* Card Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Card Number</label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-[#636E72]" size={18} />
                      <input required type="text" maxLength={19} className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl pl-12 pr-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors font-mono" placeholder="0000 0000 0000 0000" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">Expiry Date</label>
                      <input required type="text" maxLength={5} className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors font-mono" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-500 mb-2">CVC</label>
                      <div className="relative">
                        <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-[#636E72]" size={16} />
                        <input required type="text" maxLength={4} className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors font-mono" placeholder="123" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 mb-2">Name on Card</label>
                    <input required type="text" className="w-full bg-[#F8F9FA] border border-[#00685F]/10 rounded-xl px-4 py-3 text-[#2D3436] focus:outline-none focus:border-[#00685F] transition-colors" placeholder="Alex Designer" />
                  </div>
                </div>
              </section>

              {/* Submit */}
              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-white text-zinc-950 py-4 rounded-xl font-semibold hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 text-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? "Processing..." : `Subscribe — $${total}/mo`}
              </button>
            </form>
          </div>

          {/* Minimal Order Summary */}
          <div className="flex-1">
            <div className="bg-white border border-[#00685F]/10 p-6 rounded-3xl sticky top-28">
              <h2 className="text-xl font-semibold text-[#2D3436] mb-6">Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded bg-[#F8F9FA] overflow-hidden shrink-0 border border-[#00685F]/10">
                    <BookOpen className="w-full h-full p-3 text-[#00685F]" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-[#2D3436] font-medium line-clamp-1">Full Path Level Subscription</p>
                    <p className="text-[#636E72] text-xs">All Courses & Certification</p>
                  </div>
                </div>
              </div>

              <hr className="border-[#00685F]/10 mb-6" />

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax</span>
                  <span>Calculated at next step</span>
                </div>
              </div>
              
              <hr className="border-[#00685F]/10 mb-6" />
              
              <div className="flex justify-between text-[#2D3436] font-semibold text-xl mb-6">
                <span>Total</span>
                <span>${total}</span>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#636E72] bg-[#F8F9FA] py-3 rounded-xl border border-[#00685F]/10/50">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>Secure SSL Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
