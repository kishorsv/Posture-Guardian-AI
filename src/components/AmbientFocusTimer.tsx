import React from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import { FocusActivity, FocusSessionState, PostureMetrics } from "../types/posture";

interface AmbientFocusTimerProps {
  metrics: PostureMetrics;
  isCameraActive: boolean;
  focusSession: FocusSessionState;
  onStartFocus?: (activity: FocusActivity, minutes: number) => void;
  onPauseFocus?: () => void;
  onResumeFocus?: () => void;
  onNavigateToFocus?: () => void;
  className?: string;
  size?: "md" | "lg";
}

export const AmbientFocusTimer: React.FC<AmbientFocusTimerProps> = ({
  metrics,
  isCameraActive,
  focusSession,
  onStartFocus,
  onPauseFocus,
  onResumeFocus,
  onNavigateToFocus,
  className = "",
  size = "lg",
}) => {
  // Dimensions and calculations
  const dimension = size === "lg" ? 220 : 180;
  const strokeWidthTimer = 5;
  const strokeWidthScore = 8;
  const center = dimension / 2;

  // Outer ring: Ambient Focus Timer
  const timerRadius = center - strokeWidthTimer - 2;
  const timerCircumference = 2 * Math.PI * timerRadius;

  const totalFocusSeconds = (focusSession.targetMinutes || 25) * 60;
  const elapsedFocusSeconds = focusSession.elapsedSeconds || 0;
  const focusProgress = focusSession.isActive
    ? Math.min(1, Math.max(0, elapsedFocusSeconds / totalFocusSeconds))
    : 0;
  const timerDashOffset = timerCircumference - focusProgress * timerCircumference;

  // Inner ring: Posture Score
  const scoreRadius = timerRadius - strokeWidthTimer - 8;
  const scoreCircumference = 2 * Math.PI * scoreRadius;
  const scoreValue = isCameraActive ? metrics.score : 92;
  const scoreProgress = Math.min(1, Math.max(0, scoreValue / 100));
  const scoreDashOffset = scoreCircumference - scoreProgress * scoreCircumference;

  // Posture Color Scheme
  const getScoreColor = () => {
    if (!isCameraActive) return "#10B981"; // Emerald
    if (metrics.score >= 85) return "#10B981"; // Emerald
    if (metrics.score >= 70) return "#F59E0B"; // Amber
    return "#F43F5E"; // Rose
  };

  const getScoreTrackColor = () => {
    if (!isCameraActive) return "rgba(16, 185, 129, 0.15)";
    if (metrics.score >= 85) return "rgba(16, 185, 129, 0.15)";
    if (metrics.score >= 70) return "rgba(245, 158, 11, 0.15)";
    return "rgba(244, 63, 94, 0.15)";
  };

  const remainingSeconds = Math.max(
    0,
    (focusSession.targetMinutes || 25) * 60 - (focusSession.elapsedSeconds || 0)
  );
  const remainingMins = Math.floor(remainingSeconds / 60);
  const remainingSecs = remainingSeconds % 60;

  // Status check for living guardian pulse
  const isNaturalStatus =
    !isCameraActive ||
    metrics.score >= 80 ||
    metrics.statusLabel.toLowerCase().includes("natural") ||
    metrics.statusLabel.toLowerCase().includes("calibrated") ||
    metrics.statusLabel.toLowerCase().includes("good");

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* SVG Concentric Gauges: Outer Ambient Focus Ring + Inner Posture Score Ring */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: dimension, height: dimension }}
      >
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox={`0 0 ${dimension} ${dimension}`}
        >
          <defs>
            {/* Ambient Focus Timer Gradient */}
            <linearGradient
              id="ambientFocusRingGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>

            {/* Score Gradient */}
            <linearGradient
              id="scoreRingGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={getScoreColor()} />
              <stop offset="100%" stopColor={getScoreColor()} stopOpacity="0.8" />
            </linearGradient>

            {/* Subtle glow filter */}
            <filter
              id="ambientFocusGlow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* ========================================================= */}
          {/* 1. OUTER RING: AMBIENT FOCUS TIMER                        */}
          {/* ========================================================= */}
          {/* Outer Background Track */}
          <circle
            cx={center}
            cy={center}
            r={timerRadius}
            stroke={
              focusSession.isActive
                ? "rgba(51, 65, 85, 0.45)"
                : "rgba(30, 41, 59, 0.3)"
            }
            strokeWidth={strokeWidthTimer}
            fill="transparent"
            strokeDasharray={focusSession.isActive ? undefined : "3 6"}
            className="transition-colors duration-500"
          />

          {/* Outer Active Progress Ring (Ambient Focus Timer) */}
          {focusSession.isActive && (
            <circle
              cx={center}
              cy={center}
              r={timerRadius}
              stroke="url(#ambientFocusRingGradient)"
              strokeWidth={strokeWidthTimer}
              fill="transparent"
              strokeDasharray={timerCircumference}
              strokeDashoffset={timerDashOffset}
              strokeLinecap="round"
              filter="url(#ambientFocusGlow)"
              className="transition-all duration-700 ease-out"
            />
          )}

          {/* ========================================================= */}
          {/* 2. INNER RING: POSTURE SCORE CIRCLE                       */}
          {/* ========================================================= */}
          {/* Inner Background Track */}
          <circle
            cx={center}
            cy={center}
            r={scoreRadius}
            stroke={getScoreTrackColor()}
            strokeWidth={strokeWidthScore}
            fill="transparent"
            className="transition-colors duration-500"
          />

          {/* Inner Active Posture Score Ring */}
          <circle
            cx={center}
            cy={center}
            r={scoreRadius}
            stroke="url(#scoreRingGradient)"
            strokeWidth={strokeWidthScore}
            fill="transparent"
            strokeDasharray={scoreCircumference}
            strokeDashoffset={scoreDashOffset}
            strokeLinecap="round"
            className={`transition-all duration-500 ease-out ${isNaturalStatus ? "animate-natural-aura" : ""}`}
          />
        </svg>

        {/* ========================================================= */}
        {/* CENTER CONTENT: POSTURE METRICS & AMBIENT STATUS          */}
        {/* ========================================================= */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          {/* Living Guardian Subtle Emerald Aura Glow when Natural */}
          {isNaturalStatus && (
            <div className="absolute w-24 h-24 rounded-full bg-emerald-500/15 blur-xl pointer-events-none animate-natural-aura" />
          )}

          {/* Top subtle indicator badge */}
          {focusSession.isActive ? (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono-code font-bold text-emerald-300 mb-0.5 animate-pulse relative z-10">
              <Timer className="w-2.5 h-2.5 text-emerald-400" />
              <span>
                {remainingMins.toString().padStart(2, "0")}:
                {remainingSecs.toString().padStart(2, "0")}
              </span>
            </div>
          ) : (
            <span className="text-[9px] font-mono-code uppercase font-bold tracking-widest text-slate-400 mb-0.5 relative z-10">
              POSTURE
            </span>
          )}

          {/* Big Score Typography with Living Guardian subtle emerald pulse */}
          <div
            id="posture-quality-score-value"
            className={`flex items-baseline justify-center relative z-10 ${
              isNaturalStatus ? "animate-natural-pulse" : ""
            }`}
          >
            <span
              className="font-heading text-4xl sm:text-5xl font-black tracking-tight"
              style={{ color: getScoreColor() }}
            >
              {scoreValue}
            </span>
            <span className={`text-sm font-bold ml-0.5 ${isNaturalStatus ? "text-emerald-400/80" : "text-slate-400"}`}>
              %
            </span>
          </div>

          {/* Status Label */}
          <span className="text-[10px] font-semibold text-slate-300 max-w-[120px] truncate mt-0.5 relative z-10">
            {isCameraActive
              ? metrics.statusLabel
              : "Calibrated & Ready"}
          </span>
        </div>
      </div>

      {/* Ambient Focus Session Context Footer */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {focusSession.isActive ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-semibold text-white">
                {focusSession.activity || "Deep Focus"}
              </span>
              <span className="text-slate-400 font-mono-code">
                ({Math.round(focusProgress * 100)}%)
              </span>
            </div>

            {focusSession.isPaused ? (
              <button
                onClick={onResumeFocus}
                className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-slate-950 border border-emerald-500/30 transition-colors cursor-pointer"
                title="Resume focus session"
              >
                <Play className="w-3 h-3 fill-current" />
              </button>
            ) : (
              <button
                onClick={onPauseFocus}
                className="p-1.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                title="Pause focus session"
              >
                <Pause className="w-3 h-3" />
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={() => {
              if (onNavigateToFocus) {
                onNavigateToFocus();
              } else if (onStartFocus) {
                onStartFocus("Coding", 25);
              }
            }}
            className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 text-[11px] font-medium text-slate-400 hover:text-emerald-300 transition-all cursor-pointer"
          >
            <Timer className="w-3 h-3 text-emerald-400 group-hover:rotate-12 transition-transform" />
            <span>Start Focus Session</span>
          </button>
        )}
      </div>
    </div>
  );
};
