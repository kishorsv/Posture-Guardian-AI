import React, { useState } from "react";
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Laptop,
  Shield,
  Volume2,
  X,
  Play,
  Info,
} from "lucide-react";
import { AppSettings } from "../types/posture";
import { smartAlertEngine } from "../services/smartAlertEngine";
import { soundService } from "../services/soundService";

interface BackgroundGuardianModalProps {
  isOpen: boolean;
  onClose: () => void;
  isCameraActive: boolean;
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
}

export const BackgroundGuardianModal: React.FC<BackgroundGuardianModalProps> = ({
  isOpen,
  onClose,
  isCameraActive,
  settings,
  onUpdateSettings,
}) => {
  const [notificationStatus, setNotificationStatus] = useState<NotificationPermission>(
    typeof Notification !== "undefined" ? Notification.permission : "default"
  );
  const [testSent, setTestSent] = useState(false);

  if (!isOpen) return null;

  const handleRequestPermission = async () => {
    const perm = await smartAlertEngine.requestNotificationPermission();
    setNotificationStatus(perm);
    if (perm === "granted") {
      onUpdateSettings({
        ...settings,
        alerts: { ...settings.alerts, notificationEnabled: true },
      });
      smartAlertEngine.sendTestNotification();
      setTestSent(true);
      setTimeout(() => setTestSent(false), 3000);
    }
  };

  const handleTestAlert = () => {
    soundService.play(settings.alerts.soundStyle, settings.alerts.volume);
    smartAlertEngine.sendTestNotification();
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0B0F1A] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">Background Guardian Mode</h3>
              <p className="text-xs text-slate-400">Silent posture awareness while working in other tabs</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Status Checks Checklist */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code">
            System Guardian Readiness
          </div>

          {/* 1. Camera Feed */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  isCameraActive ? "bg-emerald-500 animate-pulse" : "bg-rose-500"
                }`}
              />
              <div>
                <span className="text-xs font-semibold text-white block">Camera Pose Stream</span>
                <span className="text-[11px] text-slate-400">
                  {isCameraActive ? "Active & tracking landmarks locally" : "Camera is currently stopped"}
                </span>
              </div>
            </div>
            <span
              className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded ${
                isCameraActive
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                  : "bg-rose-500/20 text-rose-300 border border-rose-500/30"
              }`}
            >
              {isCameraActive ? "READY" : "INACTIVE"}
            </span>
          </div>

          {/* 2. Web Notifications */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  notificationStatus === "granted" ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              <div>
                <span className="text-xs font-semibold text-white block">Desktop / OS Notifications</span>
                <span className="text-[11px] text-slate-400">
                  {notificationStatus === "granted"
                    ? "Permitted for background alerts"
                    : "Required to notify you when this tab is hidden"}
                </span>
              </div>
            </div>

            {notificationStatus === "granted" ? (
              <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                GRANTED
              </span>
            ) : (
              <button
                onClick={handleRequestPermission}
                className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer"
              >
                Enable
              </button>
            )}
          </div>

          {/* 3. Audio Chimes */}
          <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-2.5 h-2.5 rounded-full ${
                  settings.alerts.soundEnabled ? "bg-emerald-500" : "bg-slate-600"
                }`}
              />
              <div>
                <span className="text-xs font-semibold text-white block">Auditory Chimes</span>
                <span className="text-[11px] text-slate-400">
                  {settings.alerts.soundEnabled ? `Active (${settings.alerts.soundStyle})` : "Muted"}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onUpdateSettings({
                  ...settings,
                  alerts: { ...settings.alerts, soundEnabled: !settings.alerts.soundEnabled },
                });
              }}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium"
            >
              {settings.alerts.soundEnabled ? "Disable" : "Enable"}
            </button>
          </div>
        </div>

        {/* Browser Limitation Notice as instructed in master PRD */}
        <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-2 text-xs text-slate-400">
          <div className="flex items-center gap-2 text-slate-300 font-semibold">
            <Info className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>Optimal Multitasking Setup</span>
          </div>
          <p className="leading-relaxed">
            Modern browsers may throttle or pause webcams if a tab is placed in deep sleep. For uninterrupted background tracking:
          </p>
          <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-400 pl-1">
            <li>Keep Posture Guardian AI in a dedicated side-window or pinned tab.</li>
            <li>Allow system notifications so alerts pop up over your code editor or browser.</li>
            <li>Your camera feed is processed 100% locally with zero cloud streaming.</li>
          </ul>
        </div>

        {/* Test Alert Button */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={handleTestAlert}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-slate-700 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current text-emerald-400" />
            <span>Test Background Alert</span>
          </button>

          {testSent && (
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>Test notification & chime fired!</span>
            </span>
          )}

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            Got it, Start Working
          </button>
        </div>
      </div>
    </div>
  );
};
