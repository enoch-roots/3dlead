"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-brand-400/50 text-sm">
          © {new Date().getFullYear()} Sound Blanket. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link 
            href="/privacy" 
            className="text-brand-400/50 text-sm hover:text-brand-300 transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}

