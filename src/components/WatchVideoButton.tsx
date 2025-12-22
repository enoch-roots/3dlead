"use client";

interface WatchVideoButtonProps {
  onClick: () => void;
  variant?: "fixed" | "inline";
}

export default function WatchVideoButton({
  onClick,
  variant = "fixed",
}: WatchVideoButtonProps) {
  const baseStyles = `flex items-center gap-2 rounded-full
    bg-gradient-to-r from-brand-500 to-brand-400
    hover:from-brand-400 hover:to-brand-300
    shadow-[0_2px_10px_rgba(99,99,216,0.3)]
    hover:shadow-[0_4px_20px_rgba(99,99,216,0.4)]
    transition-all duration-300 group`;

  const variantStyles =
    variant === "fixed"
      ? "fixed bottom-6 right-4 z-40 p-2 md:px-2.5 md:py-2 opacity-70 hover:opacity-100"
      : "px-3 py-1.5";

  return (
    <button onClick={onClick} className={`${baseStyles} ${variantStyles}`}>
      <div
        className={`rounded-full bg-white/20 flex items-center justify-center
        group-hover:bg-white/30 transition-all duration-300 ${
          variant === "fixed" ? "w-8 h-8 md:w-6 md:h-6" : "w-5 h-5"
        }`}
      >
        <svg
          className={`text-white ml-0.5 ${
            variant === "fixed" ? "w-4 h-4 md:w-3 md:h-3" : "w-2.5 h-2.5"
          }`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      {variant === "fixed" ? (
        <span className="hidden md:inline text-white text-xs font-semibold">
          Watch Full Video
        </span>
      ) : (
        <span className="text-white text-xs font-semibold">Watch Video</span>
      )}
    </button>
  );
}
