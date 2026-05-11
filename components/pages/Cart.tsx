"use client";

import Link from "next/link";
import { Trash2, ArrowRight, ShieldCheck, MoveLeft } from "lucide-react";

export function Cart() {
  // Mock cart data
  const cartItems = [
    {
      id: 1,
      title: "Advanced Wireframing & Prototyping",
      type: "Course",
      price: 199,
      img: "https://images.unsplash.com/photo-1622117515670-fcb02499491f?auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      title: "Premium SaaS UI Kit",
      type: "Digital Product",
      price: 49,
      img: "https://images.unsplash.com/photo-1699040309386-11c615ed64d5?auto=format&fit=crop&q=80"
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F8F9FA]">
      <div className="max-w-5xl mx-auto px-6">
        <Link href="/courses" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#2D3436] transition-colors mb-8 text-sm font-medium">
          <MoveLeft size={16} /> Continue Shopping
        </Link>
        
        <h1 className="text-3xl md:text-4xl font-semibold text-[#2D3436] mb-10">Your Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-[2] space-y-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex gap-6 bg-white border border-[#00685F]/10 p-4 rounded-2xl">
                <div className="w-32 h-24 rounded-xl overflow-hidden shrink-0 border border-[#00685F]/10">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-between flex-1 py-1">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-[#00685F] text-xs font-semibold uppercase tracking-wider mb-1">{item.type}</p>
                      <h3 className="text-lg font-medium text-[#2D3436] line-clamp-2">{item.title}</h3>
                    </div>
                    <p className="text-lg font-semibold text-[#2D3436]">${item.price}</p>
                  </div>
                  <button className="text-[#636E72] hover:text-red-400 transition-colors flex items-center gap-1 text-sm font-medium w-fit mt-4">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="flex-1">
            <div className="bg-white border border-[#00685F]/10 p-6 rounded-2xl sticky top-28">
              <h2 className="text-xl font-semibold text-[#2D3436] mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Discount</span>
                  <span>$0</span>
                </div>
                <hr className="border-[#00685F]/10" />
                <div className="flex justify-between text-[#2D3436] font-semibold text-lg">
                  <span>Total</span>
                  <span>${subtotal}</span>
                </div>
              </div>

              <Link href="/checkout" 
                className="w-full bg-white text-zinc-950 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 mb-4"
              >
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-xs text-[#636E72]">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>Secure 256-bit SSL encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
