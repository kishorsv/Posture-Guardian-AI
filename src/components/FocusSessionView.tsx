import React, { useState } from "react";
import {
  BookOpen,
  Check,
  Code,
  Coffee,
  Cpu,
  Flame,
  LucideIcon,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import { FocusActivity, FocusSessionState, PostureMetrics } from "../types/posture";
import { soundService } from "../services/soundService";
import confetti from "canvas-confetti";

interface FocusSessionViewProps {
  session: FocusSessionState;
  onStartSession: (activity: FocusActivity, minutes: number) => void;
  onPauseSession: () => void;
  onResumeSession: () => void;
  onStopSession: () => void;
  metrics: PostureMetrics;
  isCameraActive: boolean;
  onToggleCamera: () => void;
  onOpenBreakReminder: () => void;
}

export const FocusSessionView: React.FC<FocusSessionViewProps> = ({
  session,
  onStartSession,
  onPauseSession,
  onResumeSession,
  onStopSession,
  metrics,
  isCameraActive,
  onToggleCamera,
  onOpenBreakReminder,
}) => {
  const [selectedActivity, setSelectedActivity] = useState<FocusActivity>(session.activity || "Coding");
  const [selectedMinutes, setSelectedMinutes] = useState<number>(session.targetMinutes || 25);
  const [customInput, setCustomInput] = useState<string>("");

  const activities: { id: FocusActivity; label: string; icon: LucideIcon; desc: string }[] = [
    { id: "Coding", label: "Coding", icon: Code, desc: "Monitors forward neck strain & keyboard hunch" },
    { id: "Studying", label: "Studying", icon: BookOpen, desc: "Prevents reading head drop and slouch" },
    { id: "Reading", label: "Reading", icon: BookOpen, desc: "Maintains optimal screen / text eye distance" },
    { id: "Writing", label: "Writing", icon: PenTool, desc: "Keeps shoulders level and spine tall" },
    { id: "General Work", label: "General Work", icon: Cpu, desc: "All-day high density desk protection" },
  ];

  const presets = [25, 45, 60, 90];

  const remainingSeconds = Math.max(0, session.targetMinutes * 60 - session.elapsedSeconds);
  const progressPercent = Math.min(100, (session.elapsedSeconds / (session.targetMinutes * 60)) * 100);

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    if (!isCameraActive) {
      onToggleCamera();
    }
    const mins = customInput ? parseInt(customInput, 10) || selectedMinutes : selectedMinutes;
    onStartSession(selectedActivity, mins);
    soundService.play("focus", 0.6);
  };

  return (
    <div className="space-y-6">
      {/* Active Focus Session Banner */}
      {session.isActive ? (
        <div className="bg-[#0B0F1A] rounded-[32px] p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Giant Animated Countdown Gauge */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
                {/* SVG Progress Circle */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="stroke-slate-800"
                    strokeWidth="2.5"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="stroke-emerald-500 transition-all duration-700 ease-out"
                    strokeDasharray={`${progressPercent}, 100`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>

                {/* Inner Time Display */}
                <div className="absolute flex flex-col items-center justify-center text-center">
                  <span className="text-4xl sm:text-5xl font-black font-mono-code text-white tracking-tight">
                    {formatTimer(remainingSeconds)}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1 text-xs font-semibold text-emerald-400 font-mono-code">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{session.isPaused ? "PAUSED" : session.activity}</span>
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-3 mt-6">
                {session.isPaused ? (
                  <button
                    onClick={onResumeSession}
                    className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all uppercase"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Resume</span>
                  </button>
                ) : (
                  <button
                    onClick={onPauseSession}
                    className="px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 text-xs font-bold flex items-center gap-2 transition-all uppercase"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </button>
                )}

                <button
                  onClick={onStopSession}
                  className="px-5 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold transition-all uppercase"
                >
                  End
                </button>

                <button
                  onClick={onOpenBreakReminder}
                  className="p-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs transition-all"
                  title="Take Guided Stretch Break"
                >
                  <Coffee className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Live Session Posture Analytics */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/40 rounded-3xl p-5 border border-slate-800">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Avg Score</span>
                  <div className="font-heading text-3xl font-bold text-emerald-400 mt-1">
                    {session.averageScore}%
                  </div>
                  <span className="text-[10px] text-slate-500">Session quality</span>
                </div>

                <div className="bg-slate-900/40 rounded-3xl p-5 border border-slate-800">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Alerts</span>
                  <div className="font-heading text-3xl font-bold text-white mt-1">
                    {session.alertsTriggered}
                  </div>
                  <span className="text-[10px] text-slate-500">Triggered</span>
                </div>

                <div className="bg-slate-900/40 rounded-3xl p-5 border border-slate-800 col-span-2 sm:col-span-1">
                  <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Good Posture</span>
                  <div className="font-heading text-3xl font-bold text-white mt-1">
                    {Math.round((session.goodPostureSeconds / Math.max(1, session.elapsedSeconds)) * 100)}%
                  </div>
                  <span className="text-[10px] text-emerald-500">Time aligned</span>
                </div>
              </div>

              {/* Real-time posture status in session */}
              <div className="bg-slate-900/40 rounded-3xl p-5 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      metrics.score >= 85 ? "bg-emerald-500 animate-pulse" : "bg-amber-400 animate-ping"
                    }`}
                  />
                  <div>
                    <span className="text-xs text-slate-500 block font-mono-code">Live Posture</span>
                    <span className="text-sm font-bold text-white">{metrics.statusLabel}</span>
                  </div>
                </div>
                <span className="font-mono-code font-bold text-lg text-emerald-400">
                  {metrics.score}%
                </span>
              </div>

              {/* Actionable Cue */}
              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{metrics.correctionInstruction}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Configuration / Launcher Screen */
        <div className="bg-[#0B0F1A] rounded-[32px] p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase font-mono-code">
              <Timer className="w-3.5 h-3.5" />
              <span>Ergonomic Deep Work Timer</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-2">
              Launch High Density Focus Session
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Choose your work activity and target sprint. Posture Guardian AI maintains active camera sentry and cues micro-breaks.
            </p>
          </div>

          {/* Activity Selection */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono-code">
              1. Select Activity Preset
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activities.map((act) => {
                const Icon = act.icon;
                const isSel = selectedActivity === act.id;
                return (
                  <button
                    key={act.id}
                    onClick={() => setSelectedActivity(act.id)}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 ${
                      isSel
                        ? "bg-emerald-500/10 border-emerald-500/40 shadow-sm"
                        : "bg-slate-900/30 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSel
                          ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-white">{act.label}</span>
                        {isSel && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{act.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration Presets */}
          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono-code">
              2. Target Sprint Duration
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {presets.map((mins) => {
                const isSel = selectedMinutes === mins && !customInput;
                return (
                  <button
                    key={mins}
                    onClick={() => {
                      setSelectedMinutes(mins);
                      setCustomInput("");
                    }}
                    className={`py-4 px-3 rounded-2xl border text-center transition-all ${
                      isSel
                        ? "bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-lg shadow-emerald-500/20"
                        : "bg-slate-900/40 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
                    }`}
                  >
                    <span className="text-xl font-bold block">{mins}m</span>
                    <span className="text-[10px] uppercase tracking-wider opacity-80">
                      {mins === 25 ? "Pomodoro" : mins === 45 ? "Standard" : mins === 60 ? "Deep Flow" : "Extended"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Launch CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t border-slate-800/80">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400">
                Camera Sentry:
              </span>
              <span className={`text-xs font-mono-code font-bold ${isCameraActive ? "text-emerald-400" : "text-slate-500"}`}>
                {isCameraActive ? "● Ready & Active" : "○ Will auto-activate on start"}
              </span>
            </div>

            <button
              onClick={handleStart}
              className="px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-emerald-500/25 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>START {customInput || selectedMinutes} MIN SESSION</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
