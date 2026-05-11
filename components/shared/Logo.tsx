"use client";

import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "icon-only" | "full";
  lightMode?: boolean;
}

export function Logo({ className = "", size = "md", variant = "full", lightMode = false }: LogoProps) {
  const getHClass = () => {
    if (size === "sm") return "h-8";
    if (size === "lg") return "h-14";
    return "h-11";
  };

  return (
    <div className={`${className}`}>
      <img
        src="/Logo.svg"
        alt="UX Talkabout"
        className={`${getHClass()} w-auto block`}
      />
    </div>
  );
}
