"use client";

import Link from "next/link";
import { User, BookOpen, Award, Settings } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-950">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center gap-6 mb-12 bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
          <div className="w-24 h-24 rounded-full border-4 border-[#710520]/30 overflow-hidden shrink-0">
            <img
              src="https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Alex Designer</h1>
            <p className="text-zinc-400 mb-4">alex@example.com · Joined March 2024</p>
            <Link
              href="/settings"
              className="inline-flex items-center gap-2 bg-[#710520] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-[#5a041a] transition-colors"
            >
              <Settings size={14} />
              Edit Profile
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: BookOpen, label: "Courses Enrolled", value: "4" },
            { icon: Award, label: "Certificates Earned", value: "2" },
            { icon: User, label: "Learning Streak", value: "14 days" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-[#710520]/10 text-[#710520] rounded-xl flex items-center justify-center shrink-0">
                <Icon size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{value}</p>
                <p className="text-zinc-500 text-sm">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center">
          <p className="text-zinc-400 text-lg mb-4">Your full profile and activity feed are coming soon.</p>
          <Link href="/dashboard" className="bg-[#710520] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#5a041a] transition-colors">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
