"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import EmailCapture from "@/components/EmailCapture";

export default function TopNav() {
  const [showModal, setShowModal] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/landing", label: "Landing" },
    { href: "/demo", label: "Demos" },
    { href: "/demo/video-bg", label: "Video BG" },
    { href: "/demo/video-native", label: "Video Native" },
    { href: "/brand", label: "Brand" },
    { href: "/survey", label: "Survey" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50
          bg-brand-950/80 backdrop-blur-lg
          border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <a
            href="/landing"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div
              className="w-9 h-9 rounded-lg 
                bg-gradient-to-br from-brand-500 to-brand-600
                flex items-center justify-center"
            >
              <span className="text-white font-display font-bold text-base">
                SB
              </span>
            </div>
            <span className="text-white font-display font-semibold text-lg hidden sm:block">
              Sound Blanket
            </span>
          </a>

          {/* Nav Links - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.href)
                    ? "text-white bg-white/5"
                    : "text-brand-200 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-sm
              bg-gradient-to-r from-brand-500 to-brand-400 text-white
              hover:from-brand-400 hover:to-brand-300
              shadow-[0_2px_10px_rgba(99,99,216,0.3)]
              hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)]
              transition-all duration-300"
          >
            <span className="hidden sm:inline">Get Early Access</span>
            <span className="sm:hidden">Join</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Email Capture Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />
          <div className="relative z-10 w-full max-w-md">
            <button
              onClick={() => setShowModal(false)}
              className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <EmailCapture onSuccess={() => setShowModal(false)} />
          </div>
        </div>
      )}
    </>
  );
}

