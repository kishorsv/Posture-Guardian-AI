import React from "react";
import {
  Activity,
  Bell,
  Camera,
  Lock,
  RotateCcw,
  Shield,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AppSettings, PostureMetrics, UserProfile } from "../types/posture";
import { soundService } from "../services/soundService";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  metrics: PostureMetrics;
  isCameraActive: boolean;
  onToggleCamera: () => void;
  onOpenCalibration: () => void;
  onOpenAuth: () => void;
  onOpenBackgroundGuardian: () => void;
  onOpenNotifications: () => void;
  onOpenPrivacy: () => void;
  onOpenAdmin: () => void;
  notificationCount: number;
  user: UserProfile;
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  sessionDurationSec: number;
  onOpenFocusModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onTabChange,
  metrics,
  isCameraActive,
  onToggleCamera,
  onOpenCalibration,
  onOpenAuth,
  onOpenBackgroundGuardian,
  onOpenNotifications,
  onOpenPrivacy,
  onOpenAdmin,
  notificationCount,
  user,
  settings,
  onUpdateSettings,
  sessionDurationSec,
}) => {
  const formatTime = (secs: number) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    }
    return `${mins.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const getStatusBadge = () => {
    if (!isCameraActive) {
      return {
        bg: "bg-slate-900/60 text-slate-400 border-slate-800",
        dot: "bg-slate-500",
        label: "Camera Off",
        textColor: "text-slate-400",
      };
    }
    switch (metrics.status) {
      case "excellent":
        return {
          bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          dot: "bg-emerald-500 animate-pulse",
          label: "Excellent Posture",
          textColor: "text-emerald-400",
        };
      case "good":
        return {
          bg: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
          dot: "bg-emerald-400",
          label: "Good Alignment",
          textColor: "text-emerald-300",
        };
      case "needs_attention":
      case "shoulder_imbalance":
      case "too_close":
      case "lateral_tilt":
        return {
          bg: "bg-amber-500/10 text-amber-300 border-amber-500/30",
          dot: "bg-amber-400 animate-ping",
          label: metrics.statusLabel,
          textColor: "text-amber-300",
        };
      case "slouch_detected":
      case "forward_head":
        return {
          bg: "bg-rose-500/10 text-rose-300 border-rose-500/30",
          dot: "bg-rose-400 animate-ping",
          label: metrics.statusLabel,
          textColor: "text-rose-300",
        };
      default:
        return {
          bg: "bg-slate-900 text-slate-300 border-slate-800",
          dot: "bg-slate-400",
          label: metrics.statusLabel || "Monitoring",
          textColor: "text-slate-300",
        };
    }
  };

  const statusBadge = getStatusBadge();

  const toggleMute = () => {
    const updated = {
      ...settings,
      alerts: {
        ...settings.alerts,
        soundEnabled: !settings.alerts.soundEnabled,
      },
    };
    onUpdateSettings(updated);
    if (!settings.alerts.soundEnabled) {
      soundService.play("soft", settings.alerts.volume);
    }
  };

  return (
    <header className="sticky top-0 z-30 h-16 w-full border-b border-slate-800/60 bg-[#05070A]/90 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between">
      {/* Brand & Logo */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => onTabChange("dashboard")}
          className="flex items-center group text-left focus:outline-none"
        >
          <BrandLogo size="md" />
        </button>

        {/* Live Posture Status Pill */}
        <div className={`hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold ${statusBadge.bg}`}>
          <span className={`w-2 h-2 rounded-full ${statusBadge.dot}`} />
          <span className={statusBadge.textColor}>{statusBadge.label}</span>
          {isCameraActive && metrics.score > 0 && (
            <span className="font-mono-code font-bold ml-1 text-[11px] opacity-90 text-white">
              {metrics.score}%
            </span>
          )}
        </div>
      </div>

      {/* Center Session Timer */}
      {isCameraActive && (
        <div className="hidden xl:flex items-center gap-2.5 bg-slate-900/60 border border-slate-800 rounded-full px-4 py-1 text-xs">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-slate-400">Session:</span>
          <span className="font-mono-code font-bold text-emerald-300">
            {formatTime(sessionDurationSec)}
          </span>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Background Guardian Quick Launch */}
        <button
          onClick={onOpenBackgroundGuardian}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition-all"
          title="Background Guardian Mode Settings"
        >
          <Shield className="w-3.5 h-3.5 text-emerald-400" />
          <span>Guardian</span>
        </button>

        {/* Quick Calibration Button */}
        <button
          onClick={onOpenCalibration}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-medium transition-all"
          title="Calibrate Baseline Posture"
        >
          <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
          <span>Calibrate</span>
        </button>

        {/* Camera Toggle Button */}
        <button
          onClick={onToggleCamera}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
            isCameraActive
              ? "bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20"
              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20"
          }`}
          title={isCameraActive ? "Stop Posture Camera" : "Start Posture Camera"}
        >
          <Camera className={`w-3.5 h-3.5 ${isCameraActive ? "text-rose-400" : "text-emerald-400"}`} />
          <span className="hidden sm:inline">{isCameraActive ? "Stop Camera" : "Start Camera"}</span>
        </button>

        {/* Sound Toggle */}
        <button
          onClick={toggleMute}
          className={`p-2 rounded-xl border text-xs transition-colors ${
            settings.alerts.soundEnabled
              ? "bg-slate-900 text-emerald-400 border-slate-800 hover:bg-slate-800"
              : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-400"
          }`}
          title={settings.alerts.soundEnabled ? "Sound Alerts Enabled" : "Sound Alerts Muted"}
        >
          {settings.alerts.soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>

        {/* Notification Center Bell */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs transition-colors"
          title="Notification Center"
        >
          <Bell className="w-4 h-4" />
          {notificationCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 rounded-full text-[9px] font-mono-code font-bold flex items-center justify-center">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </button>

        {/* User Avatar */}
        <div
          onClick={onOpenAuth}
          className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center cursor-pointer overflow-hidden hover:border-emerald-500/50 transition-all"
          title={`Signed in as ${user.name} (${user.role})`}
        >
          <div className="bg-gradient-to-tr from-emerald-500 to-sky-400 w-full h-full flex items-center justify-center font-bold text-xs text-slate-950 uppercase shadow-sm">
            {user.name ? user.name[0] : "A"}
          </div>
        </div>
      </div>
    </header>
  );
};

