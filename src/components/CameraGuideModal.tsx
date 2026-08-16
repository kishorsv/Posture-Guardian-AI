import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  Chrome,
  ExternalLink,
  HelpCircle,
  Laptop,
  Lock,
  Monitor,
  RefreshCw,
  Shield,
  Smartphone,
  Video,
  X,
} from "lucide-react";

interface CameraGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRetryCamera: () => void;
  onStartSimulation: () => void;
  errorMessage?: string | null;
}

type BrowserTab = "chrome" | "safari" | "edge" | "firefox" | "os";

export const CameraGuideModal: React.FC<CameraGuideModalProps> = ({
  isOpen,
  onClose,
  onRetryCamera,
  onStartSimulation,
  errorMessage,
}) => {
  const [activeTab, setActiveTab] = useState<BrowserTab>("chrome");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <div className="relative w-full max-w-2xl transform overflow-hidden rounded-3xl bg-[#0B0F1A] border border-slate-800 p-6 sm:p-8 text-left shadow-2xl transition-all space-y-6 animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                  How to Enable Camera Access
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Follow these step-by-step instructions to grant webcam permissions.
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Error notice if available */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <div>
                <span className="font-bold text-rose-200 block">System Diagnostic Report:</span>
                <span className="text-slate-300">{errorMessage}</span>
              </div>
            </div>
          )}

          {/* Browser / Platform Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-slate-800 overflow-x-auto text-xs font-semibold">
            <button
              onClick={() => setActiveTab("chrome")}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "chrome"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Chrome className="w-3.5 h-3.5" />
              <span>Chrome / Brave</span>
            </button>

            <button
              onClick={() => setActiveTab("safari")}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "safari"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>Safari</span>
            </button>

            <button
              onClick={() => setActiveTab("edge")}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "edge"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Edge</span>
            </button>

            <button
              onClick={() => setActiveTab("firefox")}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "firefox"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Firefox</span>
            </button>

            <button
              onClick={() => setActiveTab("os")}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeTab === "os"
                  ? "bg-emerald-500 text-slate-950 shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Mac / Windows OS</span>
            </button>
          </div>

          {/* Guide Content per Tab */}
          <div className="bg-slate-900/60 rounded-2xl p-5 border border-slate-800/80 space-y-4">
            {activeTab === "chrome" && (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <Chrome className="w-4 h-4 text-emerald-400" />
                  <span>Google Chrome & Brave Browser</span>
                </div>
                <ol className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      1
                    </span>
                    <span>
                      Look for the <strong>tune icon / site controls</strong> or <strong>lock icon</strong> on the left side of the address bar (URL).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      2
                    </span>
                    <span>
                      Find the <strong>Camera</strong> toggle switch and set it to <strong>Allow</strong> (or On).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      3
                    </span>
                    <span>
                      Click the <strong>Retry Camera</strong> button below, or reload this browser tab.
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {activeTab === "safari" && (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-emerald-400" />
                  <span>Apple Safari (macOS & iPadOS)</span>
                </div>
                <ol className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      1
                    </span>
                    <span>
                      In the top menu bar, click <strong>Safari</strong> &gt; <strong>Settings...</strong> (or <em>Preferences</em>).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      2
                    </span>
                    <span>
                      Navigate to the <strong>Websites</strong> tab in the top row and select <strong>Camera</strong> in the left sidebar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      3
                    </span>
                    <span>
                      Find this website in the list and set the dropdown permission to <strong>Allow</strong>.
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {activeTab === "edge" && (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-emerald-400" />
                  <span>Microsoft Edge</span>
                </div>
                <ol className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      1
                    </span>
                    <span>
                      Click the <strong>Lock / Site permissions</strong> icon on the left side of the address bar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      2
                    </span>
                    <span>
                      Click <strong>Permissions for this site</strong> or toggle <strong>Camera</strong> to <strong>Allow</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      3
                    </span>
                    <span>
                      Click <strong>Retry Camera</strong> below.
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {activeTab === "firefox" && (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-400" />
                  <span>Mozilla Firefox</span>
                </div>
                <ol className="space-y-2.5">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      1
                    </span>
                    <span>
                      Click the <strong>Camera / Permissions icon</strong> (often crossed out) to the left of the address bar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      2
                    </span>
                    <span>
                      Click the <strong>'X' next to Blocked</strong> or <strong>Clear Permission</strong> to re-trigger the browser prompt.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-emerald-400 font-mono-code font-bold flex items-center justify-center shrink-0 text-[11px] border border-slate-700">
                      3
                    </span>
                    <span>
                      Click <strong>Retry Camera</strong> and select <strong>Remember this decision &gt; Allow</strong>.
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {activeTab === "os" && (
              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="font-semibold text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Operating System Privacy Permissions</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Laptop className="w-3.5 h-3.5 text-emerald-400" />
                      macOS System Settings
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Open <strong>System Settings &gt; Privacy & Security &gt; Camera</strong> and verify your web browser is enabled with a blue checkmark.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                      Windows 10/11 Settings
                    </span>
                    <p className="text-[11px] text-slate-400">
                      Open <strong>Settings &gt; Privacy & Security &gt; Camera</strong>. Ensure <em>"Let desktop apps access your camera"</em> is turned On.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Helpful hardware & preview tips */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-slate-300 space-y-2">
            <div className="flex items-center gap-2 font-bold text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Other Common Camera Fixes:</span>
            </div>
            <ul className="list-disc list-inside text-[11px] text-slate-300 space-y-1 pl-1">
              <li>
                <strong>Camera in use by another app:</strong> Close Zoom, Microsoft Teams, FaceTime, or Discord.
              </li>
              <li>
                <strong>Physical Privacy Shutter:</strong> Ensure your laptop's sliding camera shutter is open.
              </li>
              <li>
                <strong>Embedded Preview / iFrame:</strong> If running inside an iframe, open the app in a new tab for direct device access.
              </li>
            </ul>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={() => {
                onStartSimulation();
                onClose();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Launch Virtual AI Sentry (Demo)</span>
            </button>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
              >
                Close
              </button>

              <button
                onClick={() => {
                  onRetryCamera();
                  onClose();
                }}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Camera Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
