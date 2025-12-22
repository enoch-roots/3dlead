"use client";

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-brand-400/50 text-sm">
          © {new Date().getFullYear()} Sound Blanket. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

