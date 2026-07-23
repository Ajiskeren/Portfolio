"use client";

export default function LimeButton({
  children = "Get Started",
  onClick,
}: {
  children?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="
        group relative overflow-hidden px-8 py-3.5 rounded-full 
        font-semibold text-[#1a1a1a] bg-[#C6F10E]
        transition-all duration-300 ease-out
        hover:shadow-[0_8px_30px_rgba(198,241,14,0.5)]
        active:scale-95
      "
    >
      {/* Efek shine yang bergerak saat hover */}
      <span
        className="
          absolute inset-0 -translate-x-full group-hover:translate-x-full
          transition-transform duration-700 ease-in-out
          bg-gradient-to-r from-transparent via-white/40 to-transparent
        "
      />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <svg
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </span>
    </button>
  );
}