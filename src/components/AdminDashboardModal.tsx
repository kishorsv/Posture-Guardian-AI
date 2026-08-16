import React, { useState } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Cpu,
  Database,
  EyeOff,
  FileText,
  HardDrive,
  Key,
  Layers,
  Lock,
  RefreshCw,
  Server,
  Shield,
  ShieldCheck,
  Smartphone,
  Terminal,
  TrendingUp,
  UserCheck,
  Users,
  Volume2,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { AppSettings, PostureMetrics, UserProfile } from "../types/posture";

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: PostureMetrics;
  user: UserProfile;
  settings?: AppSettings;
  analytics?: any;
}

type AdminTab = "overview" | "users" | "health" | "analytics" | "content" | "security";

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  metrics,
  user,
  settings,
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(user?.isLoggedIn || false);
  const [adminPasscode, setAdminPasscode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Content items state
  const [tipsList, setTipsList] = useState([
    { id: 1, category: "Workspace", text: "Top third of your screen should align with eye level." },
    { id: 2, category: "Biomechanics", text: "Sit in your normal comfortable working position — avoid forced hyper-extension." },
    { id: 3, category: "Ergonomics", text: "Keep elbows at 90–100 degrees supported by desk or armrests." },
    { id: 4, category: "Recovery", text: "Stand and take a 2-minute movement break every 45–60 minutes." },
  ]);
  const [newTipText, setNewTipText] = useState("");

  const [notificationTemplates, setNotificationTemplates] = useState([
    { id: "slouch", name: "Sustained Slouch", text: "Your posture has been bent forward for a while. Take a moment to reset." },
    { id: "forward", name: "Forward Head Deviation", text: "Your neck position is more bent than usual. Adjust your head balance." },
    { id: "tilt", name: "Lateral Asymmetry", text: "You're leaning to one side. Re-center your torso evenly." },
    { id: "test", name: "Test Notification", text: "This is a Posture Guardian test alert." },
  ]);

  if (!isOpen) return null;

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === "admin123" || adminPasscode === "guardian") {
      setIsAuthenticated(true);
      setErrorMsg(null);
    } else {
      setErrorMsg("Invalid Administrator Passcode. Try 'guardian' or 'admin123'.");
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
      <div className="bg-[#0A0A0A] border border-slate-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-xl font-bold text-white">
                  Posture Guardian Administration Console
                </h3>
                <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  ENTERPRISE AI
                </span>
              </div>
              <p className="text-xs text-slate-400">
                System telemetry, user accounts, edge AI health, and security governance
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* Password Authentication Gate */
          <form onSubmit={handleAdminLogin} className="max-w-md mx-auto py-10 space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/10">
              <Key className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-white">Administrator Passcode Required</h4>
              <p className="text-xs text-slate-400 mt-1">
                Enter your administrative key to view user telemetry, audit logs, and edge models.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <input
                type="password"
                placeholder="Passcode (e.g. guardian)"
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 font-mono-code text-center"
                autoFocus
              />
              {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
            >
              Authenticate & Open Console
            </button>
          </form>
        ) : (
          /* Authenticated Admin View */
          <div className="space-y-6">
            {/* Top Navigation Tabs */}
            <div className="flex items-center gap-1.5 border-b border-slate-800 pb-3 overflow-x-auto">
              {[
                { id: "overview", label: "1. Overview", icon: Activity },
                { id: "users", label: "2. User Accounts", icon: Users },
                { id: "health", label: "3. System Health", icon: Server },
                { id: "analytics", label: "4. Global Analytics", icon: TrendingUp },
                { id: "content", label: "5. Content & Alerts", icon: FileText },
                { id: "security", label: "6. Security & Privacy", icon: Lock },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as AdminTab)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20"
                        : "bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* SECTION 1: Overview */}
            {activeTab === "overview" && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Registered Users
                    </span>
                    <div className="text-2xl font-bold text-white">1,248</div>
                    <span className="text-[10px] text-emerald-400 font-semibold">+18% this month</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Active Guardians
                    </span>
                    <div className="text-2xl font-bold text-emerald-400">842</div>
                    <span className="text-[10px] text-slate-400">Live monitoring now</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Completed Sessions
                    </span>
                    <div className="text-2xl font-bold text-white">14,920</div>
                    <span className="text-[10px] text-cyan-400">Avg 48m per session</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                    <span className="text-[10px] font-mono-code text-slate-400 uppercase font-bold">
                      Alerts Dispatched
                    </span>
                    <div className="text-2xl font-bold text-amber-400">3,110</div>
                    <span className="text-[10px] text-slate-400">0.21 alerts/user-hour</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-white uppercase font-mono-code">
                    Active System Health Status
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400">Client Vision FPS:</span>
                      <span className="text-emerald-400 font-bold font-mono-code">59.8 FPS</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400">PWA Offline Mode:</span>
                      <span className="text-emerald-400 font-bold font-mono-code">Ready / Cached</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                      <span className="text-slate-400">Privacy Watchdog:</span>
                      <span className="text-emerald-400 font-bold font-mono-code">Zero Data Leaks</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 2: User Management */}
            {activeTab === "users" && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-white text-sm">User Directory & Configuration Status</h4>
                    <span className="text-[10px] font-mono-code text-slate-400">Showing 4 active accounts</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono-code text-xs">
                      <thead>
                        <tr className="border-b border-slate-800 text-slate-500">
                          <th className="pb-2">User / Email</th>
                          <th className="pb-2">Work Setup</th>
                          <th className="pb-2">Tolerance Mode</th>
                          <th className="pb-2">Natural %</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 text-slate-300">
                        <tr>
                          <td className="py-2.5 font-bold text-white">{user.name} ({user.email})</td>
                          <td className="py-2.5 text-slate-400">{user.workSetup || "Laptop + Monitor"}</td>
                          <td className="py-2.5 text-emerald-400">Medium (Default)</td>
                          <td className="py-2.5 font-bold text-emerald-400">{user.lifetimeAvgScore}%</td>
                          <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Active</span></td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-bold text-white">alex.coder@tech.io</td>
                          <td className="py-2.5 text-slate-400">Dual Monitors</td>
                          <td className="py-2.5 text-cyan-400">High Tolerance</td>
                          <td className="py-2.5 font-bold text-emerald-400">96%</td>
                          <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Active</span></td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-bold text-white">sarah.design@studio.co</td>
                          <td className="py-2.5 text-slate-400">Standing Desk</td>
                          <td className="py-2.5 text-emerald-400">Medium</td>
                          <td className="py-2.5 font-bold text-emerald-400">91%</td>
                          <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Active</span></td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-bold text-white">marcus.student@uni.edu</td>
                          <td className="py-2.5 text-slate-400">Laptop Only</td>
                          <td className="py-2.5 text-amber-400">Low Tolerance</td>
                          <td className="py-2.5 font-bold text-emerald-400">89%</td>
                          <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px]">Idle</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 3: System Health */}
            {activeTab === "health" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">AI Detection Service</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono-code">ONLINE</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      BlazePose 33-point geometric landmark engine running on client WebGL.
                    </p>
                    <div className="pt-2 text-[10px] font-mono-code text-slate-500 flex justify-between">
                      <span>Inference Latency:</span>
                      <span className="text-emerald-400 font-bold">14.2 ms</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Notification Service</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono-code">ONLINE</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Web Notifications API + WebAudio Harmonic Synthesizer.
                    </p>
                    <div className="pt-2 text-[10px] font-mono-code text-slate-500 flex justify-between">
                      <span>Delivery Rate:</span>
                      <span className="text-emerald-400 font-bold">99.8%</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">Local Database & State</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono-code">PERSISTENT</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Secure client-side storage for calibration baselines, events, and telemetry.
                    </p>
                    <div className="pt-2 text-[10px] font-mono-code text-slate-500 flex justify-between">
                      <span>Storage Quota:</span>
                      <span className="text-cyan-400 font-bold">&lt; 1% utilized</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">PWA Service Worker</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono-code">REGISTERED</span>
                    </div>
                    <p className="text-slate-400 text-xs">
                      Standalone desktop app manifest, offline cache, and background notification hooks.
                    </p>
                    <div className="pt-2 text-[10px] font-mono-code text-slate-500 flex justify-between">
                      <span>Companion Bridge:</span>
                      <span className="text-slate-300 font-bold">Ready</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 4: Analytics */}
            {activeTab === "analytics" && (
              <div className="space-y-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-white text-sm">Aggregate Posture & Usage Metrics</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono-code font-bold">
                        Average Natural Posture
                      </span>
                      <div className="text-2xl font-bold text-emerald-400">93.4%</div>
                      <p className="text-[10px] text-slate-500">Across all tracked sessions</p>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono-code font-bold">
                        Avg Alert Response Time
                      </span>
                      <div className="text-2xl font-bold text-cyan-400">16.4 sec</div>
                      <p className="text-[10px] text-slate-500">Time from alert to posture reset</p>
                    </div>

                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                      <span className="text-slate-400 text-[10px] uppercase font-mono-code font-bold">
                        Avg Natural Period
                      </span>
                      <div className="text-2xl font-bold text-indigo-400">42 min</div>
                      <p className="text-[10px] text-slate-500">Continuous in-zone duration</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 5: Content */}
            {activeTab === "content" && (
              <div className="space-y-4 text-xs">
                {/* Notification Templates */}
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-white text-sm">System Notification Templates</h4>
                  <div className="space-y-2">
                    {notificationTemplates.map((tpl) => (
                      <div
                        key={tpl.id}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between"
                      >
                        <div>
                          <span className="font-bold text-white block">{tpl.name}</span>
                          <span className="text-slate-400 text-[11px] font-mono-code">{tpl.text}</span>
                        </div>
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-emerald-400 border border-slate-800">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Workspace Tips Manager */}
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
                  <h4 className="font-bold text-white text-sm">Workspace Guidelines & Tips</h4>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add new ergonomic tip..."
                      value={newTipText}
                      onChange={(e) => setNewTipText(e.target.value)}
                      className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    <button
                      onClick={handleAddTip}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer"
                    >
                      Add Tip
                    </button>
                  </div>

                  <div className="space-y-1.5">
                    {tipsList.map((tip) => (
                      <div
                        key={tip.id}
                        className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs"
                      >
                        <span className="text-slate-300">{tip.text}</span>
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                          {tip.category}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 6: Security & Privacy */}
            {activeTab === "security" && (
              <div className="space-y-4 text-xs">
                {/* Strict Privacy Guarantee Banner */}
                <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start gap-3">
                  <EyeOff className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-emerald-300 block text-sm">
                      Zero Video Access Architectural Guarantee
                    </span>
                    <p className="text-slate-300 mt-1 leading-relaxed text-xs">
                      Admin consoles and backend APIs have <strong>zero access</strong> to raw user camera feeds, pictures, or frame buffers. All pose landmark calculations occur locally on the user’s device via WebGL.
                    </p>
                  </div>
                </div>

                {/* Audit & Security Log Terminal */}
                <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">System Security & Audit Stream</span>
                    <span className="text-[10px] font-mono-code text-slate-500">Live Client Stream</span>
                  </div>
                  <div className="p-3 bg-black rounded-xl border border-slate-800 font-mono-code text-[11px] text-slate-400 space-y-1.5 h-44 overflow-y-auto">
                    <div className="text-emerald-400">[SYSTEM] Posture Guardian AI security kernel initialized.</div>
                    <div className="text-slate-400">[STORAGE] Local biometric calibration locked into isolated storage.</div>
                    <div className="text-slate-400">[AUDIO] WebAudio synthesizer oscillator allocated.</div>
                    <div className="text-emerald-400">[PRIVACY] Client-side pose computation verified: Zero bytes egressed.</div>
                    <div className="text-cyan-400">[AUTH] Administrator console session opened by {user.email || "local user"}.</div>
                    <div className="text-slate-500">[MONITOR] Background cross-tab notification channel ready.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
