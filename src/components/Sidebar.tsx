import React from "react";
import {
  Activity,
  Bot,
  Camera,
  Compass,
  History,
  LayoutDashboard,
  Lock,
  LucideIcon,
  RotateCcw,
  Settings,
  Shield,
  ShieldCheck,
  Target,
  Timer,
  Video,
} from "lucide-react";
import { PostureMetrics } from "../types/posture";
import { BrandLogo } from "./BrandLogo";

interface SidebarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  metrics: PostureMetrics;
  isCameraActive: boolean;
  onToggleCamera: () => void;
  onOpenCalibration: () => void;
  onOpenPrivacy: () => void;
  onOpenAdmin: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  metrics,
  isCameraActive,
  onToggleCamera,
  onOpenCalibration,
  onOpenPrivacy,
  onOpenAdmin,
  isOpenMobile,
  onCloseMobile,
}) => {
  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "monitor", label: "Posture Monitor", icon: Video, badge: isCameraActive ? "LIVE" : undefined },
    { id: "focus", label: "Focus Session", icon: Timer },
    { id: "analytics", label: "Analytics", icon: Activity },
    { id: "history", label: "Posture History", icon: History },
    { id: "goals", label: "Goals & Badges", icon: Target },
    { id: "coach", label: "AI Posture Coach", icon: Bot, badge: "AI" },
    { id: "workspace", label: "Workspace Guide", icon: Compass },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleSelect = (tabId: string) => {
    onTabChange(tabId);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* High Density Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[65px] left-0 z-40 h-full lg:h-[calc(100vh-65px)] w-64 bg-[#0B0F1A] border-r border-slate-800/60 flex flex-col justify-between py-5 px-3.5 transform transition-transform duration-200 ease-in-out ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-4 overflow-y-auto pr-1">
          {/* Brand Logo in Mobile Drawer */}
          <div className="flex items-center gap-3 px-2 mb-2 lg:hidden">
            <BrandLogo size="sm" />
          </div>

          <div className="px-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono-code">
            Platform Menu
          </div>

          {/* Navigation List */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm font-semibold"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? "text-emerald-400" : "text-slate-400"
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono-code font-bold px-1.5 py-0.5 rounded ${
                        item.badge === "LIVE"
                          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse"
                          : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Telemetry & Platform Access Cards */}
        <div className="pt-3 space-y-3 border-t border-slate-800/60">
          {/* Live Posture Card */}
          <div className="bg-slate-900/40 border border-slate-800/70 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isCameraActive ? "bg-emerald-500 animate-pulse" : "bg-slate-600"}`} />
                Live Posture
              </span>
              <span
                className={`text-[11px] font-mono-code font-bold ${
                  metrics.score >= 90
                    ? "text-emerald-400"
                    : metrics.score >= 75
                    ? "text-emerald-300"
                    : metrics.score >= 60
                    ? "text-amber-400"
                    : "text-rose-400"
                }`}
              >
                {isCameraActive ? `${metrics.score}%` : "--"}
              </span>
            </div>

            {/* Score progress bar */}
            <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  metrics.score >= 85
                    ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    : metrics.score >= 70
                    ? "bg-sky-400"
                    : metrics.score >= 60
                    ? "bg-amber-400"
                    : "bg-rose-500"
                }`}
                style={{ width: `${isCameraActive ? metrics.score : 0}%` }}
              />
            </div>

            <div className="text-[10px] text-slate-400 truncate">
              {isCameraActive ? metrics.statusLabel : "Camera inactive"}
            </div>

            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                onClick={onToggleCamera}
                className={`w-full py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all border flex items-center justify-center gap-1 cursor-pointer ${
                  isCameraActive
                    ? "bg-rose-500/10 text-rose-400 border-rose-500/30 hover:bg-rose-500/20"
                    : "bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400 shadow-sm"
                }`}
              >
                <Camera className="w-3 h-3" />
                <span>{isCameraActive ? "Stop" : "Monitor"}</span>
              </button>

              <button
                onClick={onOpenCalibration}
                className="w-full py-1.5 px-2 rounded-lg text-[10px] font-medium bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 border border-slate-700/60 transition-all flex items-center justify-center gap-1 cursor-pointer"
                title="Calibrate alignment"
              >
                <RotateCcw className="w-3 h-3 text-emerald-400" />
                <span>Calibrate</span>
              </button>
            </div>
          </div>

          {/* Privacy & Admin Footer Actions */}
          <div className="flex items-center justify-between text-[11px] px-1 pt-1 text-slate-400">
            <button
              onClick={onOpenPrivacy}
              className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            >
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>Privacy Center</span>
            </button>

            <button
              onClick={onOpenAdmin}
              className="hover:text-slate-200 transition-colors text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800"
            >
              Admin Console
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

