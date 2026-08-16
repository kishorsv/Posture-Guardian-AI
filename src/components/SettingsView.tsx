import React, { useState } from "react";
import {
  Bell,
  Camera,
  Check,
  CheckCircle2,
  Lock,
  Play,
  RotateCcw,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Timer,
  Trash2,
  Volume2,
  Zap,
  Download,
  AlertTriangle,
  Monitor,
  Eye,
} from "lucide-react";
import { AppSettings, SoundAlertStyle } from "../types/posture";
import { soundService } from "../services/soundService";
import { smartAlertEngine } from "../services/smartAlertEngine";
import { storageService } from "../services/storageService";

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  onResetCalibration: () => void;
  onClearHistory: () => void;
  onTriggerTestVisualAlert?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onResetCalibration,
  onClearHistory,
  onTriggerTestVisualAlert,
}) => {
  const [saveToast, setSaveToast] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const soundStyles: { id: SoundAlertStyle; label: string; desc: string }[] = [
    { id: "soft", label: "Gentle Chime", desc: "Soft organic harmonic chime" },
    { id: "bell", label: "Zen Singing Bowl", desc: "Calm mindfulness bell" },
    { id: "chime", label: "Pure Chime", desc: "Clean dual tone reminder" },
    { id: "focus", label: "Deep Focus Tone", desc: "Minimalist soothing low frequency cue" },
  ];

  const handleTestSound = (style: SoundAlertStyle) => {
    soundService.play(style, settings.alerts.volume);
    setTestResult(`Played audio test: ${style}`);
    setTimeout(() => setTestResult(null), 3000);
  };

  const handleTestNotification = async () => {
    const perm = await smartAlertEngine.requestNotificationPermission();
    if (perm === "granted") {
      smartAlertEngine.sendTestNotification();
      setTestResult("Browser notification delivered to your operating system!");
    } else {
      setTestResult("Browser notification permission is currently denied. Enable in address bar.");
    }
    setTimeout(() => setTestResult(null), 4000);
  };

  const handleTestVisual = () => {
    if (onTriggerTestVisualAlert) {
      onTriggerTestVisualAlert();
      setTestResult("Triggered visual correction HUD banner.");
      setTimeout(() => setTestResult(null), 3000);
    }
  };

  const handleTestAll = async () => {
    soundService.play(settings.alerts.soundStyle, settings.alerts.volume);
    if (onTriggerTestVisualAlert) onTriggerTestVisualAlert();
    await smartAlertEngine.requestNotificationPermission();
    smartAlertEngine.sendTestNotification();
    setTestResult("All notification channels (Audio + Visual + OS) fired!");
    setTimeout(() => setTestResult(null), 4000);
  };

  const handleSave = (updated: AppSettings) => {
    onUpdateSettings(updated);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
  };

  const handleExportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      user: storageService.getUser(),
      settings: storageService.getSettings(),
      calibration: storageService.getCalibration(),
      analytics: storageService.getAnalytics(),
      events: storageService.getEvents(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `posture-guardian-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono-code font-bold uppercase">
            <Settings className="w-3.5 h-3.5" />
            <span>Preferences & System Control</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Application Settings
          </h2>
        </div>

        {saveToast && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium animate-in fade-in">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Settings Saved</span>
          </div>
        )}
      </div>

      {/* 0. Alert Test Center */}
      <div className="bg-[#0B0F1A] rounded-2xl p-6 border border-emerald-500/30 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-white">Alert Test Center</h3>
              <p className="text-xs text-slate-400">Verify your browser notifications, chimes, and visual banners</p>
            </div>
          </div>

          <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            System Test
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
          <button
            type="button"
            onClick={handleTestNotification}
            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4 text-emerald-400" />
            <span>Test Browser Alert</span>
          </button>

          <button
            type="button"
            onClick={() => handleTestSound(settings.alerts.soundStyle)}
            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-cyan-400" />
            <span>Test Audio Sound</span>
          </button>

          <button
            type="button"
            onClick={handleTestVisual}
            className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4 text-amber-400" />
            <span>Test Visual HUD</span>
          </button>

          <button
            type="button"
            onClick={handleTestAll}
            className="p-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex flex-col items-center justify-center gap-1.5 text-center shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Test All Channels</span>
          </button>
        </div>

        {testResult && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{testResult}</span>
          </div>
        )}
      </div>

      {/* 1. Camera & Vision Detection Settings */}
      <div className="bg-[#0B0F1A] rounded-2xl p-6 border border-slate-800 space-y-5 shadow-xl">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <Camera className="w-4 h-4 text-emerald-400" />
          Camera & Optical Pose Engine
        </h3>

        <div className="space-y-4 text-xs">
          {/* Skeleton Overlay */}
          <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
            <div>
              <span className="font-medium text-slate-200 block text-sm">Draw AI Landmark Skeleton</span>
              <p className="text-slate-400 mt-0.5">
                Displays live wireframe posture nodes over video canvas.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.camera.showSkeleton}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  camera: { ...settings.camera, showSkeleton: e.target.checked },
                })
              }
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded"
            />
          </div>

          {/* Mirror Video */}
          <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
            <div>
              <span className="font-medium text-slate-200 block text-sm">Mirror Camera Feed</span>
              <p className="text-slate-400 mt-0.5">
                Flips video horizontally to feel natural like looking into a mirror.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.camera.mirrored}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  camera: { ...settings.camera, mirrored: e.target.checked },
                })
              }
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded"
            />
          </div>
        </div>
      </div>

      {/* 2. Smart Alerts & Sound Settings */}
      <div className="bg-[#0B0F1A] rounded-2xl p-6 border border-slate-800 space-y-5 shadow-xl">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-emerald-400" />
          Smart Alert & Tolerance Engine
        </h3>

        <div className="space-y-5 text-xs">
          {/* Desktop Notifications Enabled */}
          <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
            <div>
              <span className="font-medium text-slate-200 block text-sm">Desktop OS Notifications</span>
              <p className="text-slate-400 mt-0.5">
                Send native system alerts when working in background tabs or other desktop apps.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.alerts.notificationEnabled}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  alerts: { ...settings.alerts, notificationEnabled: e.target.checked },
                })
              }
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded"
            />
          </div>

          {/* Audio Enabled */}
          <div className="flex items-center justify-between py-2 border-b border-slate-800/80">
            <div>
              <span className="font-medium text-slate-200 block text-sm">Audio Chimes</span>
              <p className="text-slate-400 mt-0.5">Play gentle audio tone when poor posture persists.</p>
            </div>
            <input
              type="checkbox"
              checked={settings.alerts.soundEnabled}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  alerts: { ...settings.alerts, soundEnabled: e.target.checked },
                })
              }
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded"
            />
          </div>

          {/* Sound Type Selection */}
          <div className="space-y-2">
            <span className="text-slate-300 font-medium block">Sound Alert Style</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {soundStyles.map((style) => (
                <div
                  key={style.id}
                  onClick={() => {
                    handleSave({
                      ...settings,
                      alerts: { ...settings.alerts, soundStyle: style.id },
                    });
                    handleTestSound(style.id);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    settings.alerts.soundStyle === style.id
                      ? "bg-emerald-500/10 border-emerald-500/40 text-white"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <div>
                    <span className="font-bold text-slate-200 block">{style.label}</span>
                    <span className="text-[11px] text-slate-400">{style.desc}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTestSound(style.id);
                    }}
                    className="p-1.5 rounded-lg bg-slate-800 text-emerald-400 hover:bg-slate-700"
                    title="Test Audio"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Alert Trigger Delay Slider */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-slate-200 block text-sm">Alert Trigger Delay (Tolerance Time)</span>
                <p className="text-slate-400 mt-0.5">
                  How long bad posture must continue before sounding an alert (prevents false alarms on brief micro-movements).
                </p>
              </div>
              <span className="font-mono-code font-bold text-emerald-400 text-sm">
                {settings.alerts.delaySeconds} seconds
              </span>
            </div>

            <input
              type="range"
              min={5}
              max={120}
              step={5}
              value={settings.alerts.delaySeconds}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  alerts: { ...settings.alerts, delaySeconds: parseInt(e.target.value, 10) },
                })
              }
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>

          {/* Alert Cooldown Slider */}
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium text-slate-200 block text-sm">Alert Cooldown Interval</span>
                <p className="text-slate-400 mt-0.5">
                  Minimum time between repeating alerts for unchanged posture.
                </p>
              </div>
              <span className="font-mono-code font-bold text-emerald-400 text-sm">
                {settings.alerts.cooldownMinutes} minutes
              </span>
            </div>

            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={settings.alerts.cooldownMinutes}
              onChange={(e) =>
                handleSave({
                  ...settings,
                  alerts: { ...settings.alerts, cooldownMinutes: parseInt(e.target.value, 10) },
                })
              }
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* 3. Reset & Local Privacy Actions */}
      <div className="bg-[#0B0F1A] rounded-2xl p-6 border border-slate-800 space-y-4 shadow-xl">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <Lock className="w-4 h-4 text-emerald-400" />
          Privacy & Storage Controls
        </h3>

        <p className="text-xs text-slate-400">
          All calibration data and session telemetry are stored exclusively inside your browser's LocalStorage with zero cloud streaming.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            onClick={handleExportData}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export Data (JSON)</span>
          </button>

          <button
            onClick={onResetCalibration}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reset Baseline Posture</span>
          </button>

          <button
            onClick={onClearHistory}
            className="px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Event History</span>
          </button>
        </div>
      </div>
    </div>
  );
};

