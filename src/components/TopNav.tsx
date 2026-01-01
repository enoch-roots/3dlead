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
    { href: "/faq", label: "FAQ" },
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
                src="/images/sb_logo_text.png"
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
                src="/images/sb_logo_short.png"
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

          {/* CTA Button - Right aligned (hidden on survey page) */}
          <div className="flex justify-end">
            {pathname !== "/survey" && (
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
            )}
          </div>
        </div>
      </nav>

      {/* Info Bar - slides behind nav on scroll (hidden on survey page) */}
      {pathname !== "/survey" && (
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
            <p className="text-xs md:text-sm text-brand-200/80 font-semibold tracking-wide">
              <span className="mx-2">
                Early Access Now Open · Limited Founder Pricing Available
              </span>
            </p>
          </div>
        </div>
      )}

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
            overflow-hidden
            ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* Purple gradient splashes - bottom 50% */}
          <div className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none">
            {/* Left side glow */}
            <div className="absolute bottom-20 -left-20 w-48 h-48 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.15)_0%,transparent_70%)] blur-2xl" />
            {/* Right side glow */}
            <div className="absolute bottom-40 -right-16 w-40 h-40 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12)_0%,transparent_70%)] blur-2xl" />
            {/* Bottom center subtle glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.1)_0%,transparent_60%)] blur-xl" />
          </div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <a href="/" className="hover:opacity-80 transition-opacity">
              <Image
                src="/images/sb_logo_text.png"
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
                  text-brand-100 hover:text-white hover:bg-brand-500/10 transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500/30 to-brand-400/20 border border-brand-400/30 flex items-center justify-center shadow-[0_0_15px_rgba(99,99,216,0.2)]">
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

            {/* CTA Button in Menu (hidden on survey page) */}
            {pathname !== "/survey" && (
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
            )}
          </nav>

          {/* Drawer Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            {/* Divider */}
            <div className="border-t border-white/10 mb-4" />

            {/* Social Links */}
            <div
              className={`flex items-center justify-center gap-6 mb-4 transform transition-all duration-300 ease-out ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${200 + navLinks.length * 50}ms`
                  : "0ms",
              }}
            >
              {/* Instagram */}
              <a
                href="https://www.instagram.com/soundblanket.io"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors group"
                aria-label="Follow us on Instagram"
              >
                <svg
                  className="w-5 h-5 text-brand-300 group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://www.youtube.com/@SoundBlanketExperience"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 transition-colors group"
                aria-label="Subscribe on YouTube"
              >
                <svg
                  className="w-5 h-5 text-brand-300 group-hover:text-white transition-colors"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>

            {/* Copyright */}
            <p
              className={`text-center text-xs text-brand-400/50 transform transition-all duration-300 ease-out ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: menuOpen
                  ? `${250 + navLinks.length * 50}ms`
                  : "0ms",
              }}
            >
              © {new Date().getFullYear()} Sound Blanket
            </p>
          </div>

          {/* Bottom decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-500/10 to-transparent pointer-events-none -z-10" />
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
