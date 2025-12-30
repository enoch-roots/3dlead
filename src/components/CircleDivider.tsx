"use client";

interface CircleDividerProps {
  className?: string;
}

export default function CircleDivider({ className = "" }: CircleDividerProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute inset-0 flex items-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-400/30 to-transparent" />
      </div>
      <div
        className="relative w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-400 
        flex items-center justify-center shadow-[0_0_30px_rgba(99,99,216,0.4)]"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>
      </div>
    </div>
  );
}

