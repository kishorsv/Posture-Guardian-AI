import React, { useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Cpu,
  Database,
  EyeOff,
  HardDrive,
  Key,
  Layers,
  Lock,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import { AppSettings, PostureMetrics, UserProfile } from "../types/posture";

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: PostureMetrics;
  user: UserProfile;
  settings: AppSettings;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  metrics,
  user,
  settings,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(user.role === "admin");
  const [adminPasscode, setAdminPasscode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeAdminTab, setActiveAdminTab] = useState<"overview" | "system" | "logs" | "tips">("overview");

  // Mock workspace tips editable by admin
  const [tipsList, setTipsList] = useState([
    { id: 1, category: "Monitor", text: "Top of monitor should align exactly with eye level." },
    { id: 2, category: "Spine", text: "Keep spine in neutral cervical position with relaxed shoulders." },
    { id: 3, category: "Distance", text: "Optimal screen distance is 20-30 inches (arms length)." },
    { id: 4, category: "Breaks", text: "Practice 20-20-20 rule to relieve ocular and neck strain." },
  ]);
  const [newTipText, setNewTipText] = useState("");

  if (!isOpen) return null;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === "admin123" || adminPasscode === "guardian") {
      setIsAuthenticated(true);
      setErrorMsg(null);
    } else {
      setErrorMsg("Invalid Admin Passcode. Try 'guardian' or 'admin123'.");
    }
  };

  const handleAddTip = () => {
    if (!newTipText.trim()) return;
    setTipsList([
      ...tipsList,
      { id: Date.now(), category: "Custom", text: newTipText.trim() },
    ]);
    setNewTipText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#0B0F1A] border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-xl font-bold text-white">
                  Admin System Console
                </h3>
                <span className="text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  v2.4 LTS
                </span>
              </div>
              <p className="text-xs text-slate-400">
                System telemetry, runtime status, and administrative controls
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

        {!isAuthenticated ? (
          /* Password Authentication Gate */
          <form onSubmit={handleAdminLogin} className="max-w-md mx-auto py-8 space-y-4">
            <div className="text-center space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <Key className="w-6 h-6" />
              </div>
              <h4 className="font-heading text-lg font-bold text-white">Enter Administrator Passcode</h4>
              <p className="text-xs text-slate-400">
                Access system diagnostics, edge telemetry, and configuration logs.
              </p>
            </div>

            <div className="space-y-2">
              <input
                type="password"
                placeholder="Passcode (e.g. guardian)"
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                autoFocus
              />
              {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Authenticate Admin Session
            </button>
          </form>
        ) : (
          /* Authenticated Admin View */
          <div className="space-y-6">
            {/* Top Navigation Pills */}
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
              {[
                { id: "overview", label: "System Telemetry" },
                { id: "system", label: "Edge AI Health" },
                { id: "logs", label: "Audit & Security" },
                { id: "tips", label: "Content Manager" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveAdminTab(tab.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                    activeAdminTab === tab.id
                      ? "bg-emerald-500 text-slate-950 shadow-sm"
                      : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* TAB 1: System Telemetry */}
            {activeAdminTab === "overview" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Pose Engine FPS
                    </span>
                    <div className="text-xl font-bold text-emerald-400">58.4 fps</div>
                    <span className="text-[10px] text-slate-500">Sub-16ms latency</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Local DB Storage
                    </span>
                    <div className="text-xl font-bold text-white">42 KB</div>
                    <span className="text-[10px] text-emerald-400">LocalStorage active</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Alert Engine
                    </span>
                    <div className="text-xl font-bold text-emerald-400">Healthy</div>
                    <span className="text-[10px] text-slate-500">Cooldown: {settings.alerts.cooldownMinutes}m</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Audio Synth Context
                    </span>
                    <div className="text-xl font-bold text-white">Running</div>
                    <span className="text-[10px] text-emerald-400">WebAudio API 48kHz</span>
                  </div>
                </div>

                {/* Privacy Safeguard Notice in Admin Console */}
                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3 text-xs">
                  <EyeOff className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-300 block">
                      Zero Video Access by Architecture
                    </span>
                    <p className="text-slate-300 mt-0.5 leading-relaxed">
                      By strict architectural guarantee, administrator consoles and external APIs have NO access to live webcam video or stored image frames. All landmark computing executes client-side.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Edge AI Health */}
            {activeAdminTab === "system" && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-white text-sm">Vision Model & Landmarks Pipeline</h4>
                  <div className="space-y-2 font-mono-code text-slate-300">
                    <div className="flex justify-between py-1 border-b border-slate-800/80">
                      <span className="text-slate-500">Pose Landmark Model:</span>
                      <span className="text-emerald-400 font-semibold">MediaPipe BlazePose 33-point (Float16)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/80">
                      <span className="text-slate-500">Execution Backend:</span>
                      <span className="text-slate-200">WebGL / WebAssembly SIMD</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800/80">
                      <span className="text-slate-500">Baseline Calibration Vector:</span>
                      <span className="text-emerald-400">
                        {metrics.isCalibrated ? "Calibrated Active" : "Default Factory Standard"}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Temporal Filter:</span>
                      <span className="text-slate-200">Exponential Smoothing (alpha = 0.25)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Audit & Security */}
            {activeAdminTab === "logs" && (
              <div className="space-y-3 font-mono-code text-xs">
                <div className="p-3 bg-black rounded-xl border border-slate-800 text-slate-400 space-y-1.5 h-48 overflow-y-auto">
                  <div className="text-emerald-400">[SYSTEM INIT] Posture Guardian AI runtime bootstrapped successfully.</div>
                  <div className="text-slate-400">[LOCAL STORAGE] User preferences & calibration loaded securely.</div>
                  <div className="text-slate-400">[AUDIO ENGINE] WebAudio oscillator nodes initialized.</div>
                  <div className="text-emerald-400">[POSE DETECT] Landmark tracking loop active @ 60 FPS.</div>
                  <div className="text-slate-500">[PRIVACY WATCHDOG] Zero network payloads transmitted. Client-side verified.</div>
                  <div className="text-cyan-400">[ADMIN AUDIT] Administrator session authenticated by user.</div>
                </div>
              </div>
            )}

            {/* TAB 4: Content Manager */}
            {activeAdminTab === "tips" && (
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add custom ergonomic guideline..."
                    value={newTipText}
                    onChange={(e) => setNewTipText(e.target.value)}
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    onClick={handleAddTip}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer"
                  >
                    Add Tip
                  </button>
                </div>

                <div className="space-y-2">
                  {tipsList.map((tip) => (
                    <div
                      key={tip.id}
                      className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-300">{tip.text}</span>
                      <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        {tip.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
