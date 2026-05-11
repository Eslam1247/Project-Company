"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowRight, User, LayoutDashboard, BookOpen, Settings, LogOut, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoadingOverlay } from "@/components/shared/LoadingOverlay";
import { Logo } from "@/components/shared/Logo";


const navLinks = [
  { name: "Courses", path: "/courses" },
  { name: "Services", path: "/services" },
  { name: "Blog", path: "/blog" },
  { name: "Products", path: "/products" },
  { name: "About", path: "/about" },
];

const dropdownLinks = [
  { icon: User, label: "View Profile", path: "/profile" },
  { icon: LayoutDashboard, label: "My Dashboard", path: "/dashboard" },
  { icon: BookOpen, label: "My Courses", path: "/dashboard" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    if (typeof window !== "undefined") {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    }
  }, [pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setIsDropdownOpen(false);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#2D3436] font-sans">
      <LoadingOverlay />
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#F8F9FA] border-b border-[#00685F]/20 h-20 flex items-center shadow-md">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center shrink-0">
              <Logo size="lg" />
            </Link>

            {/* Desktop Nav Links - Ensuring they are visible */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`px-4 py-2 text-sm font-bold rounded-full transition-all ${pathname === link.path
                    ? "bg-[#00685F] text-[#2D3436]"
                    : "text-[#00685F] hover:bg-[#00685F]/10"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 group"
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#00685F]/30 overflow-hidden group-hover:border-[#00685F] transition-colors">
                    <img
                      src="https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <ChevronDown size={16} className="text-[#00685F]" />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-14 w-56 bg-white border border-[#00685F]/10 rounded-2xl shadow-2xl overflow-hidden z-[100]"
                    >
                      <div className="px-4 py-3 border-b border-[#00685F]/5">
                        <p className="text-xs font-bold text-zinc-900">Alex Designer</p>
                        <p className="text-[10px] text-[#636E72]">alex@example.com</p>
                      </div>
                      <div className="py-2">
                        {dropdownLinks.map(({ icon: Icon, label, path }) => (
                          <Link
                            key={label}
                            href={path}
                            className="flex items-center gap-3 px-4 py-2 text-sm text-zinc-700 hover:bg-[#00685F]/5 hover:text-[#00685F]"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            <Icon size={16} />
                            {label}
                          </Link>
                        ))}
                      </div>
                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 border-t border-zinc-100 hover:bg-red-50"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="hidden sm:block px-4 py-2 text-sm font-bold text-[#00685F] hover:bg-[#00685F]/5 rounded-full transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#00685F] text-[#2D3436] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#00524B] shadow-lg shadow-[#00685F]/20 transition-all"
                >
                  Start Learning
                </Link>
              </div>
            )}

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-[#00685F]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#F8F9FA] pt-20"
          >
            <div className="px-6 py-10 flex flex-col gap-3 h-full overflow-y-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-3xl font-bold text-[#00685F] hover:opacity-70 transition-opacity py-1"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-[#00685F]/10 my-6" />

              {isLoggedIn ? (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-4 text-xl font-bold text-[#00685F]"
                  >
                    <div className="w-12 h-12 rounded-full border-2 border-[#00685F]/10 overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1571973947322-612e31b82c08?auto=format&fit=crop&q=80"
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    My Dashboard
                  </Link>
                  <button
                    onClick={handleSignOut}
                    className="text-left text-lg font-semibold text-red-600 hover:opacity-70 transition-opacity mt-4"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 mt-4">
                  <Link href="/login" className="text-2xl font-bold text-[#00685F]">
                    Log In
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-[#00685F] text-[#2D3436] px-6 py-5 rounded-2xl text-center text-xl font-bold hover:bg-[#00524B] transition-colors"
                  >
                    Start Learning
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="min-h-screen">{children}</main>

      {/* Footer */}
      <footer className="bg-[#F8F9FA] border-t border-[#E5E7EB] pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <Link href="/" className="inline-flex items-center mb-6">
                <Logo size="md" />
              </Link>
              <p className="text-[#636E72] text-sm leading-relaxed">
                A premium educational platform dedicated to mastering UX/UI design. Elevate your craft with
                world-class courses, services, and resources.
              </p>
            </div>

            <div>
              <h4 className="text-[#2D3436] font-semibold mb-6">Platform</h4>
              <ul className="space-y-4">
                <li><Link href="/courses" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">Courses</Link></li>
                <li><Link href="/services" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">UX Services</Link></li>
                <li><Link href="/products" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">Digital Products</Link></li>
                <li><Link href="/dashboard" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">User Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#2D3436] font-semibold mb-6">Resources</h4>
              <ul className="space-y-4">
                <li><Link href="/blog" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">Design Blog</Link></li>
                <li><a href="#" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">Community</a></li>
                <li><a href="#" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">Help Center</a></li>
                <li><Link href="/about" className="text-[#636E72] hover:text-[#2D3436] text-sm transition-colors">About Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#2D3436] font-semibold mb-6">Subscribe</h4>
              <p className="text-[#636E72] text-sm mb-4">Get the latest UX trends and resources in your inbox.</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-white border border-[#E5E7EB] rounded-lg px-4 py-2 text-sm text-[#2D3436] focus:outline-none focus:border-[#00685F]/50 w-full"
                />
                <button type="submit" className="bg-[#00685F] text-[#2D3436] p-2 rounded-lg hover:bg-[#00524B] transition-colors">
                  <ArrowRight size={20} />
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-[#E5E7EB] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#636E72] text-sm">
              © {new Date().getFullYear()} UX Talkabout. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[#636E72] hover:text-[#2D3436] text-sm">Twitter</a>
              <a href="#" className="text-[#636E72] hover:text-[#2D3436] text-sm">LinkedIn</a>
              <a href="#" className="text-[#636E72] hover:text-[#2D3436] text-sm">Dribbble</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
