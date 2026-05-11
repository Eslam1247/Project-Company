"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import {
  Menu,
  X,
  User,
  Settings,
  LogOut,
  ChevronDown,
  BookOpen,
  LayoutDashboard,
  Zap,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();

  const isLoggedIn =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/learn") ||
    pathname.startsWith("/account");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Courses", href: "/courses" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/blog" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const user = {
    name: "Omar Khalid",
    email: "omar@uxtalkabout.com",
  };

  return (
    <>
      <nav
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-base/80 backdrop-blur-2xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-width mx-auto flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 py-3 group shrink-0">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-brand group-hover:shadow-brand-lg transition-shadow">
              <Zap className="h-4 w-4 text-[#2D3436] fill-current" />
            </div>
            <span className="text-base font-bold tracking-tight text-[#2D3436]">
              UX Talk <span className="text-brand-400">About</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative rounded-lg px-4 py-2 text-[13px] font-medium transition-all duration-200",
                    isActive
                      ? "text-brand-400"
                      : "text-text-secondary hover:bg-white/[0.04] hover:text-[#2D3436]"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-brand-500" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Theme Toggle & Desktop auth */}
          <div className="hidden items-center gap-4 lg:flex">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-text-secondary hover:bg-surface transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <div className="h-4 w-px bg-border" />
            {!isLoggedIn ? (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-[13px] font-medium text-text-secondary transition-all hover:bg-white/[0.04] hover:text-[#2D3436]"
                >
                  Login
                </Link>
                <Button
                  href="/register"
                  size="sm"
                  className="rounded-lg px-5 font-semibold text-sm shadow-brand"
                >
                  Sign Up
                </Button>
              </>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2 pr-3.5 transition-all hover:border-brand-500/20 hover:bg-white/[0.06]"
                >
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-[#2D3436] font-semibold text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <div className="hidden text-left xl:block">
                    <p className="text-xs font-semibold leading-none text-[#2D3436]">{user.name}</p>
                    <p className="mt-0.5 text-[10px] font-medium text-brand-400">Member</p>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-text-muted transition-transform",
                      isProfileOpen && "rotate-180"
                    )}
                  />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 top-full z-50 mt-2 w-52 overflow-hidden rounded-xl border border-white/[0.07] shadow-strong animate-slide-down"
                    style={{ background: "rgba(14,15,22,0.97)" }}
                  >
                    <div className="border-b border-white/[0.05] px-4 py-3">
                      <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">Account</p>
                      <p className="mt-1 truncate text-xs font-medium text-[#2D3436]">{user.email}</p>
                    </div>
                    <div className="p-2">
                      {[
                        { href: "/dashboard/overview", icon: LayoutDashboard, label: "Dashboard" },
                        { href: "/dashboard/courses", icon: BookOpen, label: "My Courses" },
                        { href: "/dashboard/settings", icon: Settings, label: "Settings" },
                      ].map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-text-secondary transition-all hover:bg-white/[0.04] hover:text-[#2D3436]"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          <item.icon className="h-4 w-4" />
                          <span className="text-[13px] font-medium">{item.label}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-white/[0.05] p-2">
                      <Link
                        href="/login"
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-text-muted transition-all hover:bg-red-500/10 hover:text-red-400"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <LogOut className="h-4 w-4" />
                        <span className="text-[13px] font-medium">Sign Out</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Toggle & hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-text-secondary hover:bg-surface transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition-all hover:bg-surface hover:text-text-primary"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 lg:hidden overflow-y-auto border-t border-border bg-base"
        >
          <div className="container-width py-8 pb-24 space-y-8 animate-slide-down">
            {/* Nav links */}
            <div className="space-y-1">
              <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-wider text-text-disabled">Navigation</p>
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3.5 text-sm font-semibold transition-all",
                      isActive
                        ? "bg-brand-500/10 text-brand-400"
                        : "text-text-secondary hover:bg-white/[0.04] hover:text-[#2D3436]"
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Auth area */}
            <div className="space-y-3 border-t border-white/[0.05] pt-6">
              {!isLoggedIn ? (
                <>
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-xl px-4 py-3 text-center text-sm font-semibold text-text-secondary hover:bg-white/[0.04] hover:text-[#2D3436] transition-all"
                  >
                    Login
                  </Link>
                  <Button
                    href="/register"
                    fullWidth
                    size="lg"
                    className="h-14 rounded-xl font-semibold shadow-brand"
                    onClick={() => setIsOpen(false)}
                  >
                    Sign Up Free
                  </Button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { href: "/dashboard/overview", icon: LayoutDashboard, label: "Dashboard" },
                    { href: "/dashboard/settings", icon: Settings, label: "Settings" },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="flex flex-col items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 text-text-secondary transition-all hover:bg-white/[0.06] hover:text-[#2D3436]"
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="text-[11px] font-semibold">{item.label}</span>
                    </Link>
                  ))}
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 py-3 text-text-muted transition-all hover:bg-red-500/10 hover:text-red-400"
                  >
                    <LogOut className="h-4 w-4" />
                    <span className="text-[11px] font-semibold">Sign Out</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
