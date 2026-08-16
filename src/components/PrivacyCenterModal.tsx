import React, { useState } from "react";
import {
  Lock,
  Shield,
  ShieldCheck,
  Download,
  Trash2,
  CheckCircle2,
  ServerOff,
  Cpu,
  EyeOff,
  FileText,
  X,
} from "lucide-react";
import { storageService } from "../services/storageService";

interface PrivacyCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearAllData: () => void;
}

export const PrivacyCenterModal: React.FC<PrivacyCenterModalProps> = ({
  isOpen,
  onClose,
  onClearAllData,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!isOpen) return null;

  const handleExportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      user: storageService.getUser(),
      settings: storageService.getSettings(),
      calibration: storageService.getCalibration(),
      analytics: storageService.getAnalytics(),
      events: storageService.getEvents(),
      goals: storageService.getGoals(),
      achievements: storageService.getAchievements(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `posture-guardian-telemetry-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0B0F1A] border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">
                Privacy & Data Sovereignty Center
              </h3>
              <p className="text-xs text-slate-400">
                100% On-Device Processing • Zero Cloud Video Storage
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Pillars of Privacy */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Local WebAssembly</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Biomechanical pose estimation runs completely on your CPU/GPU inside the browser.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <EyeOff className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Frames Discarded</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Video frames are mathematically reduced to coordinate angles and instantly discarded.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <ServerOff className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">No Cloud Transmit</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              No images, videos, or camera recordings are ever uploaded or transmitted across the web.
            </p>
          </div>
        </div>

        {/* Data Architecture Pipeline Flow */}
        <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code flex items-center gap-2">
            <FileText className="w-3.5 h-3.5 text-emerald-400" />
            <span>Local Pipeline Architecture</span>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono-code text-slate-300 overflow-x-auto py-2 gap-2">
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-center shrink-0">
              📷 Local Camera
            </div>
            <span className="text-emerald-400">→</span>
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-center shrink-0">
              ⚡ MediaPipe Vision
            </div>
            <span className="text-emerald-400">→</span>
            <div className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-center shrink-0">
              📐 Angular Vectors
            </div>
            <span className="text-emerald-400">→</span>
            <div className="p-2 rounded-lg bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-center shrink-0">
              🔒 Local Storage
            </div>
          </div>
        </div>

        {/* Actions: Export Data & Clear All Data */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold text-white">Export My Telemetry</h4>
              <p className="text-[11px] text-slate-400">
                Download a complete JSON export of your sessions, goals, calibration baseline, and posture scores.
              </p>
            </div>

            <button
              onClick={handleExportData}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-slate-700 transition-all shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export JSON</span>
            </button>
          </div>

          {downloadSuccess && (
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>Telemetry data downloaded successfully to your computer.</span>
            </div>
          )}

          <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs font-bold text-rose-400">Purge Local Data</h4>
              <p className="text-[11px] text-slate-400">
                Permanently deletes all stored baseline calibration, history events, and analytics records.
              </p>
            </div>

            {confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setConfirmClear(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onClearAllData();
                    setConfirmClear(false);
                    onClose();
                  }}
                  className="px-3.5 py-1.5 rounded-lg bg-rose-500 text-white font-bold text-xs"
                >
                  Confirm Delete
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmClear(true)}
                className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-semibold flex items-center gap-2 transition-all shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete All Data</span>
              </button>
            )}
          </div>
        </div>

        {/* Footer Medical Disclaimer */}
        <div className="text-center text-[10px] text-slate-500 pt-1">
          Posture Guardian AI is built with privacy-by-design principles for everyday ergonomic awareness.
        </div>
      </div>
    </div>
  );
};
