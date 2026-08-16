import React, { useState } from "react";
import {
  Activity,
  ArrowRight,
  Award,
  Bell,
  Bot,
  Brain,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  Eye,
  Flame,
  Globe,
  HeartPulse,
  Laptop,
  Lock,
  Play,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  Users,
  Video,
  Zap,
} from "lucide-react";

interface LandingPageProps {
  onStartPostureCheck: () => void;
  onExploreFeatures: () => void;
  onOpenCoach: () => void;
  onOpenWorkspace: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartPostureCheck,
  onExploreFeatures,
  onOpenCoach,
  onOpenWorkspace,
}) => {
  const [activeDemoState, setActiveDemoState] = useState<"optimal" | "slouch" | "forward_head">("optimal");

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 overflow-x-hidden selection:bg-cyan-500 selection:text-black">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden opacity-40">
        <div className="absolute top-[-150px] left-[15%] w-[500px] h-[500px] bg-cyan-600/25 blur-[140px] rounded-full" />
        <div className="absolute top-[50px] right-[15%] w-[450px] h-[450px] bg-emerald-600/20 blur-[130px] rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-12 lg:pt-20 pb-16 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: "6s" }} />
            <span>Next-Gen Computer Vision Posture Intelligence</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
            Sit Better. Focus Longer. <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Work Smarter.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Real-time AI posture awareness designed for coding, studying, reading, and everyday computer work. Eliminate neck strain and fatigue with privacy-first client-side vision.
          </p>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={onStartPostureCheck}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
            >
              <Camera className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
              <span>Start Posture Check</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreFeatures}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-semibold text-sm sm:text-base transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>Explore Features</span>
            </button>
          </div>

          {/* Privacy Badge Guarantee */}
          <div className="pt-3 flex items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% On-Device Processing</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Zero Raw Video Uploads</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>Zero Lag (60 FPS)</span>
            </div>
          </div>
        </div>

        {/* Hero Visual: Interactive AI Posture Workspace Simulator */}
        <div className="mt-12 lg:mt-16 relative max-w-5xl mx-auto">
          {/* Glow Frame */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 via-emerald-500/20 to-indigo-500/30 rounded-2xl blur-xl opacity-70" />

          <div className="relative glass-panel rounded-2xl p-4 sm:p-6 border border-slate-700/80 shadow-2xl overflow-hidden">
            {/* Top Mock Window Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="font-mono-code text-slate-400 ml-2 text-[11px]">
                  live_vision_stream // posture_guardian_v2.4
                </span>
              </div>

              {/* State Switcher for Live Demo */}
              <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-lg border border-slate-800">
                <span className="text-[11px] text-slate-400 px-1.5">Simulate:</span>
                <button
                  onClick={() => setActiveDemoState("optimal")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                    activeDemoState === "optimal"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Optimal (96%)
                </button>
                <button
                  onClick={() => setActiveDemoState("forward_head")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                    activeDemoState === "forward_head"
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Forward Head (74%)
                </button>
                <button
                  onClick={() => setActiveDemoState("slouch")}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all ${
                    activeDemoState === "slouch"
                      ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Slouch (52%)
                </button>
              </div>
            </div>

            {/* Main Stage Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
              {/* Left Live Workspace Visual with AI Landmark Overlays */}
              <div className="lg:col-span-8 relative aspect-[16/10] bg-slate-950 rounded-xl overflow-hidden border border-slate-800/80 flex items-center justify-center">
                {/* AI Laser Scan Line Animation */}
                <div className="absolute inset-x-0 h-1 ai-scan-line pointer-events-none z-20" />

                {/* Holographic Cyber Grid Background */}
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgba(6, 182, 212, 0.4) 1px, transparent 0)`,
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Simulated Developer / Knowledge Worker SVG Scene with Skeletal Landmark Vectors */}
                <svg className="w-full h-full max-h-[380px]" viewBox="0 0 640 400" fill="none">
                  {/* Laptop & Workspace Desk */}
                  <rect x="180" y="320" width="280" height="12" rx="4" fill="#1e293b" />
                  <polygon points="260,260 380,260 410,310 230,310" fill="#334155" />
                  <rect x="250" y="190" width="140" height="90" rx="6" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
                  {/* Laptop Screen Code Glow */}
                  <line x1="265" y1="210" x2="310" y2="210" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />
                  <line x1="265" y1="225" x2="360" y2="225" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                  <line x1="265" y1="240" x2="340" y2="240" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
                  <line x1="265" y1="255" x2="320" y2="255" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

                  {/* Ergonomic Office Chair Backrest */}
                  <path d="M 170 120 Q 150 240 180 340" stroke="#334155" strokeWidth="14" strokeLinecap="round" fill="none" />
                  <rect x="150" y="330" width="100" height="16" rx="8" fill="#1e293b" />

                  {/* Sitting Human Pose Dynamic Vectors based on simulated state */}
                  {activeDemoState === "optimal" && (
                    <g>
                      {/* Torso & Head Upright */}
                      <circle cx="320" cy="110" r="32" fill="#1e293b" stroke="#10b981" strokeWidth="2.5" />
                      {/* Spine Alignment Axis */}
                      <line x1="320" y1="142" x2="320" y2="270" stroke="#10b981" strokeWidth="4" strokeDasharray="4 2" />
                      {/* Shoulders */}
                      <line x1="250" y1="170" x2="390" y2="170" stroke="#10b981" strokeWidth="4" />
                      <circle cx="250" cy="170" r="7" fill="#10b981" />
                      <circle cx="390" cy="170" r="7" fill="#10b981" />
                      <circle cx="320" cy="110" r="5" fill="#34d399" />
                      <circle cx="320" cy="155" r="4" fill="#10b981" />
                      <circle cx="320" cy="270" r="6" fill="#10b981" />

                      {/* Head optical bounding box */}
                      <rect x="280" y="70" width="80" height="80" rx="8" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="6 4" />
                      <text x="320" y="60" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
                        OPTIMAL CERVICAL ALIGNMENT (0° TILT)
                      </text>
                    </g>
                  )}

                  {activeDemoState === "forward_head" && (
                    <g>
                      {/* Head reaching forward toward screen */}
                      <circle cx="365" cy="130" r="32" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                      {/* Spine forward bent */}
                      <path d="M 365 162 Q 340 200 310 270" stroke="#f59e0b" strokeWidth="4" strokeDasharray="4 2" fill="none" />
                      {/* Shoulders tilted */}
                      <line x1="260" y1="175" x2="395" y2="165" stroke="#f59e0b" strokeWidth="4" />
                      <circle cx="260" cy="175" r="7" fill="#f59e0b" />
                      <circle cx="395" cy="165" r="7" fill="#f59e0b" />
                      <circle cx="365" cy="130" r="5" fill="#fbbf24" />

                      <rect x="325" y="90" width="80" height="80" rx="8" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="6 4" />
                      <text x="365" y="80" textAnchor="middle" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
                        ⚠️ FORWARD HEAD LEAN (+24° DEVIATION)
                      </text>
                    </g>
                  )}

                  {activeDemoState === "slouch" && (
                    <g>
                      {/* Head and torso collapsed */}
                      <circle cx="300" cy="165" r="32" fill="#1e293b" stroke="#f43f5e" strokeWidth="2.5" />
                      {/* Slouched curved spine */}
                      <path d="M 300 197 Q 240 230 290 285" stroke="#f43f5e" strokeWidth="4" strokeDasharray="4 2" fill="none" />
                      {/* Asymmetric shoulders */}
                      <line x1="230" y1="210" x2="370" y2="185" stroke="#f43f5e" strokeWidth="4" />
                      <circle cx="230" cy="210" r="7" fill="#f43f5e" />
                      <circle cx="370" cy="185" r="7" fill="#f43f5e" />
                      <circle cx="300" cy="165" r="5" fill="#fb7185" />

                      <rect x="260" y="125" width="80" height="80" rx="8" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="6 4" />
                      <text x="300" y="115" textAnchor="middle" fill="#fb7185" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
                        🔴 SEVERE LUMBAR & THORACIC SLOUCH
                      </text>
                    </g>
                  )}
                </svg>

                {/* Live Floating Status Badge */}
                <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/80 flex items-center gap-2 text-xs">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      activeDemoState === "optimal"
                        ? "bg-emerald-400 animate-pulse"
                        : activeDemoState === "forward_head"
                        ? "bg-amber-400"
                        : "bg-rose-400 animate-ping"
                    }`}
                  />
                  <span className="font-semibold text-slate-200">
                    {activeDemoState === "optimal"
                      ? "Excellent Posture"
                      : activeDemoState === "forward_head"
                      ? "Forward Head Angle"
                      : "Slouching Detected"}
                  </span>
                </div>

                {/* Live Distance Meter */}
                <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700/80 text-[11px] font-mono-code text-cyan-300">
                  Screen Distance: {activeDemoState === "optimal" ? "62 cm (Optimal)" : activeDemoState === "forward_head" ? "41 cm (Too Close)" : "35 cm (Slouched)"}
                </div>
              </div>

              {/* Right Telemetry Tele-Cards */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
                {/* Score Gauge Card */}
                <div className="glass-card rounded-xl p-4 border border-slate-700/70">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-cyan-400" />
                      Live Posture Score
                    </span>
                    <span className="text-[10px] uppercase font-mono-code font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Real-time
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span
                      className={`font-heading text-4xl font-extrabold ${
                        activeDemoState === "optimal"
                          ? "text-emerald-400"
                          : activeDemoState === "forward_head"
                          ? "text-amber-400"
                          : "text-rose-400"
                      }`}
                    >
                      {activeDemoState === "optimal" ? "96" : activeDemoState === "forward_head" ? "74" : "52"}%
                    </span>
                    <span className="text-xs text-slate-400">
                      {activeDemoState === "optimal" ? "Flawless Ergonomics" : activeDemoState === "forward_head" ? "Needs Attention" : "Correction Required"}
                    </span>
                  </div>

                  <div className="w-full h-2 bg-slate-800 rounded-full mt-3 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        activeDemoState === "optimal"
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400 w-[96%]"
                          : activeDemoState === "forward_head"
                          ? "bg-gradient-to-r from-amber-500 to-yellow-400 w-[74%]"
                          : "bg-gradient-to-r from-rose-500 to-red-400 w-[52%]"
                      }`}
                    />
                  </div>
                </div>

                {/* Biometric Breakdown */}
                <div className="glass-card rounded-xl p-4 border border-slate-700/70 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Spine Alignment</span>
                    <span className="font-mono-code font-semibold text-slate-200">
                      {activeDemoState === "optimal" ? "98% Vertical" : activeDemoState === "forward_head" ? "79% Inclined" : "54% Curved"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Shoulder Level</span>
                    <span className="font-mono-code font-semibold text-slate-200">
                      {activeDemoState === "optimal" ? "0.4° (Balanced)" : activeDemoState === "forward_head" ? "2.1° (Slight)" : "6.8° (Imbalanced)"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Smart Alert Delay</span>
                    <span className="font-mono-code text-cyan-300 font-semibold">30s Configurable</span>
                  </div>
                </div>

                {/* Instant Action Button */}
                <button
                  onClick={onStartPostureCheck}
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Launch Live Camera Check</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillar Highlights */}
      <section className="py-16 lg:py-24 border-t border-slate-800/80 bg-[#0b101d] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Crafted for Knowledge Workers & Deep Focus
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Unlike invasive tools or dumb web timers, Posture Guardian AI combines high-speed computer vision with smart delay intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">100% Privacy Protected</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                All computer vision pose estimation runs directly in your local browser sandbox. No video, images, or biometric streams are ever sent to any remote server.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Bell className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">Smart Delay Alert Engine</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                No annoying instant false alarms. Posture Guardian tracks duration thresholds (e.g. 30s) and intelligent cooldown intervals before sounding pleasant chimes.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Timer className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">Focus & Study Sessions</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Seamlessly integrated Pomodoro and deep work timers for coding, writing, and research with automatic micro-break stretch prompts.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">AI Coach & Ergonomics</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Receive personalized posture insights, workspace desk-height audits, and voice stretch coaching powered by Gemini AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Pathways Section */}
      <section className="py-14 border-t border-slate-800 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={onStartPostureCheck}
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-cyan-400 font-bold uppercase">Quick Start</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h4 className="font-heading text-xl font-bold text-white">5-Step Posture Calibration</h4>
            <p className="text-xs text-slate-400">
              Calibrate your custom baseline sitting posture in under 15 seconds.
            </p>
          </div>

          <div
            onClick={onOpenCoach}
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-indigo-400 font-bold uppercase">AI Companion</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h4 className="font-heading text-xl font-bold text-white">Talk to Posture Coach AI</h4>
            <p className="text-xs text-slate-400">
              Ask questions about neck stretches, monitor ergonomics, and sitting stamina.
            </p>
          </div>

          <div
            onClick={onOpenWorkspace}
            className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-800 cursor-pointer group space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-code text-emerald-400 font-bold uppercase">Ergonomics</span>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h4 className="font-heading text-xl font-bold text-white">Optimize Your Workspace</h4>
            <p className="text-xs text-slate-400">
              Interactive calculator for monitor height, chair lumbar support, and desk alignment.
            </p>
          </div>
        </div>
      </section>

      {/* Mandatory Medical Disclaimer Banner */}
      <footer className="py-8 border-t border-slate-800/80 bg-[#080c14] text-xs text-slate-500 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-slate-400 font-semibold">
            <HeartPulse className="w-4 h-4 text-cyan-400" />
            <span>Health & Productivity Notice</span>
          </div>
          <p className="leading-relaxed text-slate-400">
            Posture Guardian AI provides general posture awareness and productivity guidance. It is not a medical diagnostic tool and does not replace professional medical advice.
          </p>
          <div className="pt-2 text-[11px] text-slate-400">
            © 2026 Posture Guardian AI. All rights reserved. Made for focused creators and healthy developers.
          </div>
        </div>
      </footer>
    </div>
  );
};
