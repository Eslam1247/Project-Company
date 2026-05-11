"use client";

import { useState } from "react";
import { User, Bell, Lock, Trash2 } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", icon: User, label: "Profile" },
    { id: "notifications", icon: Bell, label: "Notifications" },
    { id: "security", icon: Lock, label: "Security" },
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-white mb-10">Account Settings</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="lg:w-56 shrink-0">
            <nav className="bg-zinc-900 border border-zinc-800 rounded-2xl p-2 flex lg:flex-col gap-1">
              {tabs.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all w-full text-left ${
                    activeTab === id
                      ? "bg-[#710520] text-white"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            {activeTab === "profile" && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-6">Profile Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">First Name</label>
                    <input defaultValue="Alex" type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Last Name</label>
                    <input defaultValue="Designer" type="text" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input defaultValue="alex@example.com" type="email" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Bio</label>
                  <textarea rows={3} placeholder="Tell us about yourself" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors resize-none" />
                </div>
                <button className="bg-[#710520] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#5a041a] transition-colors">
                  Save Changes
                </button>
              </div>
            )}

            {activeTab === "notifications" && (
              <div>
                <h2 className="text-xl font-bold text-white mb-6">Notification Preferences</h2>
                {["New course releases", "Promotions & discounts", "Weekly digest", "Community activity"].map((item) => (
                  <div key={item} className="flex items-center justify-between py-4 border-b border-zinc-800 last:border-0">
                    <span className="text-zinc-300 text-sm">{item}</span>
                    <div className="w-10 h-5 bg-[#710520] rounded-full flex items-center justify-end pr-0.5 cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "security" && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-6">Security Settings</h2>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Current Password</label>
                  <input type="password" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">New Password</label>
                  <input type="password" className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#710520] transition-colors" placeholder="••••••••" />
                </div>
                <button className="bg-[#710520] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#5a041a] transition-colors">
                  Update Password
                </button>
                <div className="border-t border-zinc-800 pt-6">
                  <button className="flex items-center gap-2 text-red-500 hover:text-red-400 text-sm font-semibold transition-colors">
                    <Trash2 size={14} /> Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
