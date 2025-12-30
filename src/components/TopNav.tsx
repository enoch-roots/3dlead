"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import EmailCapture from "@/components/EmailCapture";
import { VideoModal } from "@/components/sections";

export default function TopNav() {
  const [showModal, setShowModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/about", label: "About Us" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Track scroll for info bar animation
  useEffect(() => {
    const handleScroll = () => {
      // Info bar disappears after scrolling 150px
      const progress = Math.min(window.scrollY / 150, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50
          bg-brand-950/80 backdrop-blur-lg
          border-b border-white/5"
      >
        <div className="max-w-6xl mx-auto py-2.5 px-4 md:px-0 grid grid-cols-3 items-center">
          {/* Left - Hamburger on mobile, Logo on desktop */}
          <div className="flex justify-start items-center">
            {/* Hamburger Button - Mobile only */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-1.5 -ml-1.5 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Logo - Desktop only */}
            <a
              href="/"
              className="hidden md:block hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/textlogo3.png"
                alt="Sound Blanket"
                width={120}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </a>
          </div>

          {/* Center - Logo on mobile, Nav Links on desktop */}
          <div className="flex items-center justify-center">
            {/* Mobile: Logo centered */}
            <a
              href="/"
              className="md:hidden hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/justlogo3.png"
                alt="Sound Blanket"
                width={40}
                height={40}
                className="w-10 h-10"
                priority
              />
            </a>
            {/* Desktop: Nav Links */}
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
          </div>

          {/* CTA Button - Right aligned */}
          <div className="flex justify-end">
            <button
              onClick={() => setShowModal(true)}
              className="inline-flex items-center gap-2 px-3 sm:px-5 py-1.5 rounded-full font-semibold text-sm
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
        </div>
      </nav>

      {/* Info Bar - slides behind nav on scroll */}
      <div
        className="fixed left-0 right-0 z-40 overflow-hidden transition-all duration-300 ease-out"
        style={{
          top: "56px", // Below the nav
          transform: `translateY(${-scrollProgress * 100}%)`,
          opacity: 1 - scrollProgress,
          pointerEvents: scrollProgress >= 1 ? "none" : "auto",
        }}
      >
        <div
          className="bg-brand-900/40 backdrop-blur-md border-b border-white/5
            py-2 text-center"
        >
          <p className="text-xs md:text-sm text-brand-200/80 font-medium tracking-wide">
            <span className="mx-2">
              Early Access Now Open · Limited Founder Pricing Available
            </span>
          </p>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-[60] md:hidden transition-opacity duration-300 ease-out ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        {/* Drawer Panel */}
        <div
          className={`absolute top-0 left-0 h-full w-[80%] max-w-[320px] 
            bg-gradient-to-b from-brand-900 via-brand-950 to-brand-950
            shadow-[4px_0_40px_rgba(0,0,0,0.5)]
            transform transition-transform duration-300 ease-out
            ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <a href="/" className="hover:opacity-80 transition-opacity">
              <Image
                src="/images/textlogo3.png"
                alt="Sound Blanket"
                width={100}
                height={33}
                className="h-8 w-auto"
                loading="lazy"
              />
            </a>
            <button
              onClick={() => setMenuOpen(false)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <svg
                className="w-5 h-5 text-white/70 hover:text-white"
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
          </div>

          {/* Navigation Links */}
          <nav className="p-4">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className={`transform transition-all duration-300 ease-out ${
                    menuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-4 opacity-0"
                  }`}
                  style={{
                    transitionDelay: menuOpen ? `${100 + index * 50}ms` : "0ms",
                  }}
                >
                  <a
                    href={link.href}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive(link.href)
                        ? "text-white bg-gradient-to-r from-brand-500/20 to-brand-400/10 border-l-2 border-brand-400"
                        : "text-brand-200 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Divider */}
            <div className="my-6 border-t border-white/10" />

            {/* Watch Video in Menu */}
            <div
              className={`transform transition-all duration-300 ease-out ${
                menuOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-4 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${100 + navLinks.length * 50}ms`
                  : "0ms",
              }}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(() => setShowVideoModal(true), 300);
                }}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-base font-medium 
                  text-brand-200 hover:text-white hover:bg-white/5 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-brand-400 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                Watch Video
              </button>
            </div>

            {/* CTA Button in Menu */}
            <div
              className={`mt-6 transform transition-all duration-300 ease-out ${
                menuOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-4 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${150 + navLinks.length * 50}ms`
                  : "0ms",
              }}
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setTimeout(() => setShowModal(true), 300);
                }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base
                  bg-gradient-to-r from-brand-500 to-brand-400 text-white
                  shadow-[0_4px_20px_rgba(99,99,216,0.3)]
                  active:scale-[0.98] transition-transform"
              >
                Get Early Access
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

          {/* Bottom decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-500/5 to-transparent pointer-events-none" />
        </div>
      </div>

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
            <EmailCapture
              variant="modal"
              onSuccess={() => setShowModal(false)}
            />
          </div>
        </div>
      )}

      {/* Preload video thumbnails lazily in background */}
      <div className="hidden" aria-hidden="true">
        {/* Desktop video thumbnail */}
        <Image
          src="https://vumbnail.com/1145508475.jpg"
          alt=""
          width={1}
          height={1}
          loading="lazy"
          unoptimized
        />
        {/* Mobile video thumbnail */}
        <Image
          src="https://vumbnail.com/1145509274.jpg"
          alt=""
          width={1}
          height={1}
          loading="lazy"
          unoptimized
        />
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={showVideoModal}
        onClose={() => setShowVideoModal(false)}
      />
    </>
  );
}
