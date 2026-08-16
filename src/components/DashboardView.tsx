import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  Bell,
  BellOff,
  BookOpen,
  Bot,
  Briefcase,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code,
  Compass,
  Download,
  Flame,
  HeartPulse,
  Info,
  Laptop,
  Lightbulb,
  Maximize2,
  Minimize2,
  Monitor,
  Pause,
  PenTool,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Timer,
  Users,
  Video,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { DailyAnalytics, FocusActivity, FocusSessionState, PostureMetrics, UserProfile } from "../types/posture";
import { ComfortZoneGauge } from "./ComfortZoneGauge";
import { AmbientFocusTimer } from "./AmbientFocusTimer";
import { PostureTrendWidget } from "./PostureTrendWidget";
import { soundService } from "../services/soundService";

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
  const [isMinimalMode, setIsMinimalMode] = useState<boolean>(false);
  const [isAlertsMuted, setIsAlertsMuted] = useState<boolean>(false);
  const [isPausedAlerts, setIsPausedAlerts] = useState<boolean>(false);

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
    correctionsCount: 3,
    longestGoodStreakMin: 47,
  };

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

  const handleMuteToggle = () => {
    setIsAlertsMuted(!isAlertsMuted);
    if (!isAlertsMuted) {
      soundService.play("soft", 0.3);
    }
  };

  // If user activated Minimal Mode (Requirement 28)
  if (isMinimalMode) {
    return (
      <div className="max-w-xl mx-auto py-12 px-4 space-y-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-[#0A0A0A] border border-emerald-500/30 rounded-3xl p-8 shadow-2xl shadow-emerald-500/10 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <button
              onClick={() => setIsMinimalMode(false)}
              className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-all text-xs flex items-center gap-1.5 cursor-pointer"
              title="Expand Full Dashboard"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full View</span>
            </button>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 text-xs font-mono-code font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>GUARDIAN ACTIVE</span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white mt-2">
                Natural Posture
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Monitoring silently in background. Only excessive, sustained deviations will trigger alerts.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 font-mono-code text-xs text-slate-300 grid grid-cols-2 gap-3">
            <div className="text-left">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Natural Zone</span>
              <span className="text-emerald-400 font-bold text-base animate-natural-pulse">
                {isCameraActive ? `${metrics.score}%` : "94%"}
              </span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block text-[10px] uppercase font-bold">Alert Mode</span>
              <span className="text-slate-200 font-bold text-base">
                {isAlertsMuted ? "MUTED" : "SOUND + NOTIFY"}
              </span>
            </div>
          </div>

          {/* Compact Quick Actions */}
          <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={() => setIsPausedAlerts(!isPausedAlerts)}
              className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1 transition-all cursor-pointer ${
                isPausedAlerts
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:text-white"
              }`}
            >
              <Pause className="w-4 h-4" />
              <span className="text-[10px]">{isPausedAlerts ? "Resume" : "Pause"}</span>
            </button>

            <button
              onClick={handleMuteToggle}
              className={`p-2.5 rounded-xl border text-xs font-medium flex flex-col items-center gap-1 transition-all cursor-pointer ${
                isAlertsMuted
                  ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                  : "bg-slate-900 text-slate-300 border-slate-800 hover:text-white"
              }`}
            >
              {isAlertsMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              <span className="text-[10px]">{isAlertsMuted ? "Unmute" : "Mute"}</span>
            </button>

            <button
              onClick={onOpenCalibration}
              className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium flex flex-col items-center gap-1 transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px]">Recalibrate</span>
            </button>

            <button
              onClick={onToggleCamera}
              className="p-2.5 rounded-xl bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-medium flex flex-col items-center gap-1 transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4 text-rose-400" />
              <span className="text-[10px]">Stop</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* High Density Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/60">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              {getGreeting()}, {user.name.split(" ")[0]}
            </h2>
            <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Work Naturally. Stay Aware.
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-0.5">
            Your silent posture guardian observes your personalized comfort zone.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setIsMinimalMode(true)}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            title="Switch to Minimal Productivity Mode"
          >
            <Minimize2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Minimal Mode</span>
          </button>

          <button
            onClick={onOpenBackgroundGuardian}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            <span>Background Sentry</span>
          </button>

          <button
            onClick={() => onNavigateTab("monitor")}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Video className="w-3.5 h-3.5 text-emerald-400" />
            <span>Live HUD</span>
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

      {/* QUICK CONTROL STRIP (Requirement 25) */}
      <div className="bg-[#0A0A0A] border border-slate-800/90 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code">
              GUARDIAN
            </span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold font-mono-code">
              <span className={`w-2 h-2 rounded-full ${isCameraActive ? "bg-emerald-400 animate-pulse" : "bg-emerald-500"}`} />
              <span>ACTIVE</span>
            </div>
          </div>

          <div className="h-4 w-px bg-slate-800 hidden sm:block" />

          <div className="flex items-center gap-3 text-xs">
            <div>
              <span className="text-slate-500 mr-1">Posture:</span>
              <span className="font-semibold text-emerald-400">Natural</span>
            </div>
            <div>
              <span className="text-slate-500 mr-1">Alerts:</span>
              <span className={`font-semibold ${isAlertsMuted ? "text-rose-400" : "text-slate-200"}`}>
                {isAlertsMuted ? "MUTED" : isPausedAlerts ? "PAUSED" : "ON"}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons: [ Pause ] [ Mute ] [ Recalibrate ] [ Stop ] */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            onClick={() => setIsPausedAlerts(!isPausedAlerts)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              isPausedAlerts
                ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                : "bg-slate-900 text-slate-300 hover:text-white border-slate-800"
            }`}
          >
            <Pause className="w-3 h-3" />
            <span>{isPausedAlerts ? "Resume" : "Pause"}</span>
          </button>

          <button
            onClick={handleMuteToggle}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
              isAlertsMuted
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                : "bg-slate-900 text-slate-300 hover:text-white border-slate-800"
            }`}
          >
            {isAlertsMuted ? <VolumeX className="w-3 h-3 text-rose-400" /> : <Volume2 className="w-3 h-3 text-emerald-400" />}
            <span>{isAlertsMuted ? "Unmute" : "Mute"}</span>
          </button>

          <button
            onClick={onOpenCalibration}
            className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-cyan-400" />
            <span>Recalibrate</span>
          </button>

          <button
            onClick={onToggleCamera}
            className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Camera className="w-3 h-3 text-rose-400" />
            <span>Stop</span>
          </button>
        </div>
      </div>

      {/* Activity Selector: "What are you doing?" */}
      <div className="bg-[#0A0A0A] border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code">
              Current Work Mode
            </span>
            <span className="text-[10px] text-slate-500">Adapts natural movement tolerance to your activity</span>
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
          {/* REQUIREMENT 26: CURRENT POSTURE - NATURAL HERO CARD */}
          <div className="relative flex-1 min-h-[380px] bg-[#0A0A0A] rounded-[32px] border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between p-6 sm:p-7">
            {/* Background Texture & Silhouette Vector */}
            <div className="absolute inset-0 bg-[#070B12] flex items-center justify-center pointer-events-none opacity-40">
              <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-950/40 via-transparent to-transparent" />
              <svg className="absolute w-3/4 h-3/4 text-emerald-500/20" viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="30" r="12" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M100 42 L100 110 M70 65 L130 65 M70 65 L65 110 M130 65 L135 110 M100 110 L75 160 M100 110 L125 160"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Top Status Header */}
            <div className="relative z-10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-slate-400 block">
                  CURRENT POSTURE STATUS
                </span>
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    NATURAL
                  </span>
                </div>
              </div>

              <div className="bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-slate-800 text-xs font-mono-code text-emerald-400 font-bold">
                Spine Vert: {metrics.spineVerticality}%
              </div>
            </div>

            {/* Middle Natural Range Visual Bar (Requirement 26) */}
            <div className="relative z-10 my-6 bg-slate-900/70 p-4 rounded-2xl border border-slate-800/80 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-code text-slate-400 uppercase font-bold">
                  Natural Posture Range
                </span>
                <span className="font-mono-code font-bold text-emerald-400 text-sm animate-natural-pulse">
                  {isCameraActive ? `${metrics.score}%` : "94%"}
                </span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  style={{ width: `${isCameraActive ? metrics.score : 94}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Your posture remained within your personalized natural comfort zone for {isCameraActive ? metrics.score : 94}% of monitored time.
              </p>
            </div>

            {/* Bottom Telemetry Strip: Monitoring, Alerts Today, Last Alert */}
            <div className="relative z-10 grid grid-cols-3 gap-3 text-center border-t border-slate-800/80 pt-4">
              <div>
                <span className="text-[10px] font-mono-code text-slate-500 uppercase block">Monitoring</span>
                <span className="font-mono-code font-bold text-white text-sm">
                  {Math.floor(todayData.monitoringMinutes / 60)}h {todayData.monitoringMinutes % 60}m
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono-code text-slate-500 uppercase block">Alerts Today</span>
                <span className="font-mono-code font-bold text-emerald-400 text-sm">
                  {todayData.correctionsCount}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-mono-code text-slate-500 uppercase block">Last Alert</span>
                <span className="font-mono-code font-bold text-slate-300 text-sm">
                  42 min ago
                </span>
              </div>
            </div>
          </div>

          {/* Smart Tolerance Zone Gauge */}
          <ComfortZoneGauge
            metrics={metrics}
            isCameraActive={isCameraActive}
            delaySeconds={30}
          />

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
          <div className="bg-gradient-to-br from-[#0A0A0A] to-[#0D131F] p-6 sm:p-7 rounded-[32px] border border-slate-800 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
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
                  : '"Work naturally. Stay aware. Let AI guard your focus."'}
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

          {/* Desktop Companion & PWA Card (Requirement 18 & 19) */}
          <div className="bg-[#0A0A0A] border border-slate-800 rounded-[32px] p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm tracking-wide text-white flex items-center gap-2">
                <Laptop className="w-4 h-4 text-emerald-400" />
                CROSS-PLATFORM MODES
              </h4>
              <span className="text-[10px] font-mono-code font-bold bg-slate-900 px-2 py-0.5 rounded text-emerald-400 border border-slate-800">
                PWA / TRAY
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/70 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Install Posture Guardian (PWA)</span>
                  </span>
                  <span className="text-[10px] font-mono-code text-emerald-400 font-bold">READY</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Run as a standalone window with native OS notification badges and persistent settings.
                </p>
              </div>

              <div className="p-3.5 bg-slate-900/60 rounded-2xl border border-slate-800/70 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Desktop Companion (Tray)</span>
                  </span>
                  <span className="text-[10px] font-mono-code text-slate-500 font-bold">ARCH READY</span>
                </div>
                <p className="text-slate-400 text-[11px] leading-relaxed">
                  Provides background menu bar sentry across VS Code, Chrome, Terminal, and desktop tools.
                </p>
              </div>
            </div>

            <div className="pt-2 text-center">
              <p className="text-[10px] text-slate-500 leading-relaxed px-2">
                Posture Guardian AI provides general ergonomic awareness. It is not a medical tool and does not diagnose medical conditions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
