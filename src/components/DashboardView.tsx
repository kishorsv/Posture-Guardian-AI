import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  HeartPulse,
  Info,
  Laptop,
  Lightbulb,
  Play,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Video,
  Zap,
  BookOpen,
  Code,
  PenTool,
  Users,
  Briefcase,
} from "lucide-react";
import { DailyAnalytics, FocusActivity, FocusSessionState, PostureMetrics, UserProfile } from "../types/posture";
import { ComfortZoneGauge } from "./ComfortZoneGauge";
import { AmbientFocusTimer } from "./AmbientFocusTimer";
import { PostureTrendWidget } from "./PostureTrendWidget";

interface DashboardViewProps {
  metrics: PostureMetrics;
  isCameraActive: boolean;
  onToggleCamera: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenCalibration: () => void;
  onOpenBackgroundGuardian: () => void;
  user: UserProfile;
  analytics: DailyAnalytics[];
  focusSession: FocusSessionState;
  onSelectActivity?: (act: FocusActivity) => void;
  onStartFocus?: (activity: FocusActivity, minutes: number) => void;
  onPauseFocus?: () => void;
  onResumeFocus?: () => void;
  onStopFocus?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  isCameraActive,
  onToggleCamera,
  onNavigateTab,
  onOpenCalibration,
  onOpenBackgroundGuardian,
  user,
  analytics,
  focusSession,
  onSelectActivity,
  onStartFocus,
  onPauseFocus,
  onResumeFocus,
  onStopFocus,
}) => {
  const [selectedActivity, setSelectedActivity] = useState<FocusActivity>("Coding");

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const todayData = analytics[analytics.length - 1] || {
    averageScore: 94,
    monitoringMinutes: 140,
    goodPosturePercent: 92,
    correctionsCount: 5,
    longestGoodStreakMin: 52,
  };

  const remainingFocusMins = focusSession.isActive
    ? Math.max(0, focusSession.targetMinutes - Math.floor(focusSession.elapsedSeconds / 60))
    : 45;
  const remainingFocusSecs = focusSession.isActive
    ? (60 - (focusSession.elapsedSeconds % 60)) % 60
    : 0;

  const activities: { id: FocusActivity; label: string; icon: any }[] = [
    { id: "Coding", label: "Coding", icon: Code },
    { id: "Studying", label: "Studying", icon: BookOpen },
    { id: "Reading", label: "Reading", icon: BookOpen },
    { id: "Writing", label: "Writing", icon: PenTool },
    { id: "Meeting", label: "Meeting", icon: Users },
    { id: "General Work", label: "General Work", icon: Briefcase },
  ];

  const handleActivityChange = (act: FocusActivity) => {
    setSelectedActivity(act);
    if (onSelectActivity) onSelectActivity(act);
  };

  return (
    <div className="space-y-6">
      {/* High Density Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/60">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
            {getGreeting()}, {user.name.split(" ")[0]}
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Your silent posture guardian is calibrated and standing by.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={onOpenBackgroundGuardian}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Background Guardian</span>
          </button>

          <button
            onClick={() => onNavigateTab("monitor")}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Video className="w-3.5 h-3.5 text-emerald-400" />
            <span>Monitor HUD</span>
          </button>

          <button
            onClick={onToggleCamera}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              isCameraActive
                ? "bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30"
                : "bg-emerald-500 text-slate-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
            }`}
          >
            <Camera className="w-3.5 h-3.5" />
            <span>{isCameraActive ? "Stop Camera" : "Start Camera"}</span>
          </button>
        </div>
      </div>

      {/* Activity Selector: "What are you doing?" */}
      <div className="bg-[#0B0F1A] border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code">
              Current Activity
            </span>
            <span className="text-[10px] text-slate-500">Adapts posture threshold to your work mode</span>
          </div>
          <span className="text-xs text-emerald-400 font-mono-code font-bold">
            {selectedActivity}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {activities.map((act) => {
            const Icon = act.icon;
            const isSelected = selectedActivity === act.id;
            return (
              <button
                key={act.id}
                onClick={() => handleActivityChange(act.id)}
                className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/40 shadow-sm font-semibold"
                    : "bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? "text-emerald-400" : "text-slate-500"}`} />
                <span>{act.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main High Density 12-Column Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 8-Column Block */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Top Hero Container (Skeleton & Live Telemetry) */}
          <div className="relative flex-1 min-h-[380px] bg-slate-900 rounded-[32px] border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between p-6">
            {/* Background Texture & Skeleton Graphic */}
            <div className="absolute inset-0 bg-[#0F172A] flex items-center justify-center pointer-events-none">
              <div className="w-full h-full opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-700 via-transparent to-transparent"></div>
              <svg className="absolute w-4/5 h-4/5 text-emerald-500/40" viewBox="0 0 200 200" fill="none">
                <path
                  d="M100 20 L100 80 M70 45 L130 45 M70 45 L70 85 M130 45 L130 85 M100 80 L100 130 M100 130 L70 170 M100 130 L130 170"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="100" cy="30" r="12" stroke="currentColor" strokeWidth="2" />
                <circle cx="70" cy="45" r="3" fill="currentColor" />
                <circle cx="130" cy="45" r="3" fill="currentColor" />
                <circle cx="100" cy="80" r="3" fill="currentColor" />
              </svg>
            </div>

            {/* Top Live Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${isCameraActive ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`}></div>
                <span className="text-xs font-bold tracking-widest uppercase font-mono-code text-white">
                  {isCameraActive ? "Live AI Processing" : "Offline / Standby"}
                </span>
              </div>

              <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-mono-code text-emerald-400 font-bold">
                Spine Vert: {metrics.spineVerticality}%
              </div>
            </div>

            {/* Bottom Floating Telemetry & Session CTA */}
            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-end justify-between gap-4 pt-24">
              <div className="bg-black/50 backdrop-blur-lg p-4 rounded-2xl border border-white/10 space-y-1.5">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-mono-code">
                  Alignment Confidence
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-36 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.6)]"
                      style={{ width: `${isCameraActive ? metrics.confidence : 95}%` }}
                    ></div>
                  </div>
                  <span className="text-xs font-mono-code font-bold text-emerald-400">
                    {isCameraActive ? `${metrics.confidence}%` : "95%"}
                  </span>
                </div>
              </div>

              <button
                onClick={onToggleCamera}
                className="bg-emerald-500 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-3 cursor-pointer hover:bg-emerald-400 transition-all text-xs tracking-wider uppercase"
              >
                {isCameraActive ? (
                  <>
                    <span className="w-2.5 h-2.5 bg-slate-950 rounded-sm"></span>
                    <span>PAUSE MONITORING</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>LAUNCH AI SENTRY</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Smart Tolerance Zone Gauge */}
          <ComfortZoneGauge
            metrics={metrics}
            isCameraActive={isCameraActive}
            delaySeconds={30}
          />

          {/* Bottom 3-Card Metric Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-3xl space-y-1">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider font-mono-code">
                Posture Score
              </div>
              <div className="text-3xl font-bold text-emerald-400">
                {isCameraActive ? `${metrics.score}%` : `${todayData.averageScore}%`}
              </div>
              <div className="text-[10px] text-slate-500">
                {metrics.score >= 90 ? "+4% from yesterday" : metrics.statusLabel}
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-3xl space-y-1">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider font-mono-code">
                Corrections
              </div>
              <div className="text-3xl font-bold text-white">
                {todayData.correctionsCount}
              </div>
              <div className="text-[10px] text-slate-500">
                24m since last alert
              </div>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-3xl space-y-1">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider font-mono-code">
                Focus Time
              </div>
              <div className="text-3xl font-bold text-white">
                {Math.floor(todayData.monitoringMinutes / 60)}h {todayData.monitoringMinutes % 60}m
              </div>
              <div className="text-[10px] text-emerald-500 font-medium">
                Goal: 4h 00m (Daily Target)
              </div>
            </div>
          </div>

          {/* 60-Minute Posture Trend Recharts Area Chart Widget */}
          <PostureTrendWidget
            metrics={metrics}
            isCameraActive={isCameraActive}
            analytics={analytics}
          />
        </div>

        {/* Right 4-Column Block */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Posture Score & Ambient Focus Timer Card */}
          <div className="bg-gradient-to-br from-[#0B0F1A] to-slate-900/90 p-6 sm:p-7 rounded-[32px] border border-slate-800 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
            {/* Ambient Background Glow when session active */}
            {focusSession.isActive && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
            )}

            <div className="w-full flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider font-mono-code text-slate-400">
                <Timer className="w-3.5 h-3.5 text-emerald-400" />
                <span>Ambient Focus Sentry</span>
              </div>
              {focusSession.isActive ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono-code font-bold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>ACTIVE</span>
                </span>
              ) : (
                <span className="text-[10px] font-mono-code text-slate-500 uppercase">
                  STANDBY
                </span>
              )}
            </div>

            {/* Concentric Posture Score Circle + Ambient Focus Timer Ring */}
            <div className="my-2">
              <AmbientFocusTimer
                metrics={metrics}
                isCameraActive={isCameraActive}
                focusSession={focusSession}
                onStartFocus={onStartFocus}
                onPauseFocus={onPauseFocus}
                onResumeFocus={onResumeFocus}
                onNavigateToFocus={() => onNavigateTab("focus")}
                size="lg"
              />
            </div>

            <div className="mt-2 space-y-1">
              <h3 className="text-base font-bold text-white tracking-tight">
                {focusSession.isActive ? `${focusSession.activity} Deep Work Sprint` : "Deep Work Posture Sentry"}
              </h3>
              <p className="text-xs text-slate-400 italic max-w-[240px] mx-auto leading-relaxed">
                {focusSession.isActive
                  ? "Ambient ring tracks focus interval while the inner core guards your spinal angle."
                  : '"The secret of your future is hidden in your daily posture routine."'}
              </p>
            </div>

            {/* Quick action button */}
            <div className="w-full pt-4 mt-2 border-t border-slate-800/80">
              <button
                onClick={() => onNavigateTab("focus")}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs tracking-wider uppercase rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>{focusSession.isActive ? "MANAGE FOCUS SPRINT" : "LAUNCH DEEP WORK MODE"}</span>
              </button>
            </div>
          </div>

          {/* Posture Coach Tips Card */}
          <div className="flex-1 bg-[#0B0F1A] border border-slate-800 rounded-[32px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm tracking-wide text-white flex items-center gap-2">
                <Bot className="w-4 h-4 text-emerald-400" />
                POSTURE COACH
              </h4>
              <span className="text-[10px] font-mono-code font-bold bg-slate-800 px-2 py-1 rounded text-emerald-400 border border-slate-700">
                AI TIPS
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3.5 p-3.5 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You tend to lean forward at the 40-minute mark. Try moving your monitor 2 inches closer.
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 bg-slate-900/50 rounded-2xl border border-slate-800/50 opacity-80">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Shoulder alignment has improved by 12% compared to last week. Keep it up!
                </p>
              </div>
            </div>

            <div className="pt-2 text-center">
              <p className="text-[10px] text-slate-500 leading-relaxed px-2">
                Posture Guardian AI provides general ergonomic awareness. It is not a medical tool and does not replace medical advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

