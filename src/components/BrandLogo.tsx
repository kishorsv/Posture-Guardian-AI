import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  tagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "",
  size = "md",
  showText = true,
  tagline = false,
}) => {
  const sizeMap = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  const textMap = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Geometric PG Symbol: Human Posture + Shield + AI Wave */}
      <div
        className={`${sizeMap[size]} relative rounded-xl bg-gradient-to-br from-[#0F172A] via-[#05070A] to-[#062016] p-0.5 border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.25)] flex items-center justify-center shrink-0 group`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1.5"
        >
          {/* Shield Outline */}
          <path
            d="M24 4L38 9.5V21C38 30.5 32 38.5 24 43C16 38.5 10 30.5 10 21V9.5L24 4Z"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300 group-hover:stroke-emerald-400"
          />

          {/* Spine & Head Silhouette */}
          <circle cx="24" cy="15" r="3.2" fill="#34D399" />
          <path
            d="M24 19.5V31"
            stroke="#34D399"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Level Shoulders / Bio AI Wave */}
          <path
            d="M17 23.5Q24 21.5 31 23.5"
            stroke="#10B981"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* AI Pulse Signal Nodes */}
          <circle cx="17" cy="23.5" r="1.5" fill="#6EE7B7" />
          <circle cx="31" cy="23.5" r="1.5" fill="#6EE7B7" />
          <circle cx="24" cy="31" r="1.5" fill="#10B981" />

          {/* Subtle Emerald Glow Accent */}
          <path
            d="M19 12L24 7L29 12"
            stroke="#6EE7B7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className={`font-heading font-extrabold tracking-tight text-white flex items-center gap-1 ${textMap[size]}`}>
            <span>POSTURE</span>
            <span className="text-emerald-400">GUARDIAN</span>
            <span className="text-[10px] uppercase font-mono-code font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 ml-1">
              AI
            </span>
          </div>
          {tagline && (
            <span className="text-[11px] text-slate-400 font-medium tracking-wide">
              Work Naturally. Stay Aware.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
