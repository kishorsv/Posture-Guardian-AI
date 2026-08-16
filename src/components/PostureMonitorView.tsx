import React, { useRef, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  Bot,
  Camera,
  CameraOff,
  CheckCircle2,
  ChevronRight,
  Eye,
  HelpCircle,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  Sliders,
  Sparkles,
  UserCheck,
  Video,
  Volume2,
  Zap,
} from "lucide-react";
import { AppSettings, PoseLandmarks, PostureMetrics } from "../types/posture";
import { SimulationPreset } from "../services/poseDetectionEngine";
import { CameraGuideModal } from "./CameraGuideModal";

interface PostureMonitorViewProps {
  metrics: PostureMetrics;
  landmarks: PoseLandmarks | null;
  isCameraActive: boolean;
  isSimulation: boolean;
  onToggleCamera: () => void;
  onStartSimulation: () => void;
  onSelectSimulationPreset: (preset: SimulationPreset) => void;
  currentSimulationPreset: SimulationPreset;
  onOpenCalibration: () => void;
  settings: AppSettings;
  onUpdateSettings: (settings: AppSettings) => void;
  cameraError: string | null;
  onRetryCamera: () => void;
}

export const PostureMonitorView: React.FC<PostureMonitorViewProps> = ({
  metrics,
  isCameraActive,
  isSimulation,
  onToggleCamera,
  onStartSimulation,
  onSelectSimulationPreset,
  currentSimulationPreset,
  onOpenCalibration,
  settings,
  onUpdateSettings,
  cameraError,
  onRetryCamera,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showPermissionGuide, setShowPermissionGuide] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const monitorContainerRef = useRef<HTMLDivElement | null>(null);

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      monitorContainerRef.current?.requestFullscreen().catch((err) => console.warn(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.warn(err));
      setIsFullscreen(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-400 stroke-emerald-400";
    if (score >= 75) return "text-cyan-400 stroke-cyan-400";
    if (score >= 60) return "text-amber-400 stroke-amber-400";
    return "text-rose-400 stroke-rose-400";
  };

  const simulationPresets: { id: SimulationPreset; label: string; desc: string }[] = [
    { id: "good", label: "Optimal Posture (96%)", desc: "Balanced cervical spine and level shoulders" },
    { id: "slouch", label: "Test Slouch (48%)", desc: "Spine compression with collapsed shoulders" },
    { id: "forward_head", label: "Test Forward Head (52%)", desc: "Neck jutting forward close to screen" },
    { id: "shoulder_tilt", label: "Test Shoulder Tilt (64%)", desc: "Asymmetrical lateral shoulder lean" },
    { id: "dynamic", label: "Natural Cycle (Adaptive)", desc: "Realistic ergonomic shifts and recovery" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner with Posture Status & Guidance */}
      <div
        className={`rounded-2xl p-4 lg:p-5 border transition-all duration-300 ${
          metrics.score >= 85
            ? "border-emerald-500/30 bg-emerald-950/20"
            : metrics.score >= 65
            ? "border-amber-500/30 bg-amber-950/20"
            : "border-rose-500/30 bg-rose-950/25"
        }`}
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center font-heading text-lg font-bold border ${
                metrics.score >= 85
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : metrics.score >= 65
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  : "bg-rose-500/20 text-rose-300 border-rose-500/40"
              }`}
            >
              {isCameraActive ? metrics.score : "--"}
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                  {isCameraActive ? metrics.statusLabel : "Posture Monitoring Inactive"}
                </h3>
                {isCameraActive && (
                  <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-slate-900 text-emerald-400 border border-slate-700">
                    Confidence {metrics.confidence}%
                  </span>
                )}
                {isSimulation && (
                  <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <Bot className="w-3 h-3" />
                    <span>Virtual AI Sentry</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {isCameraActive
                  ? metrics.correctionInstruction
                  : "Start the camera or launch Virtual AI Sentry mode to begin real-time posture landmark tracking."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center flex-wrap">
            <button
              onClick={onOpenCalibration}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
              <span>{metrics.isCalibrated ? "Recalibrate" : "Calibrate"}</span>
            </button>

            <button
              onClick={onToggleCamera}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
                isCameraActive
                  ? "bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40"
                  : "bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20"
              }`}
            >
              {isCameraActive ? (
                <>
                  <CameraOff className="w-3.5 h-3.5" />
                  <span>Stop Active Feed</span>
                </>
              ) : (
                <>
                  <Camera className="w-3.5 h-3.5" />
                  <span>Start Camera</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Simulation Control Bar (when simulation is active) */}
      {isSimulation && (
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <span>Interactive Pose Simulation Presets</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-500/30">Active</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Switch biometric presets below to test alert responses, cervical spine metrics, and AI coaching.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {simulationPresets.map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectSimulationPreset(p.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  currentSimulationPreset === p.id
                    ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
                    : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                }`}
                title={p.desc}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Monitoring Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Camera Video & HUD Canvas */}
        <div
          ref={monitorContainerRef}
          className="lg:col-span-8 relative rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between aspect-[16/11] sm:aspect-[16/10] bg-[#0B0F1A] shadow-2xl"
        >
          {/* Top Camera HUD Bar */}
          <div className="absolute top-0 inset-x-0 z-20 p-3 bg-gradient-to-b from-slate-950/90 to-transparent flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isCameraActive ? "bg-emerald-400 animate-pulse" : "bg-slate-500"
                }`}
              />
              <span className="font-mono-code text-[11px] font-semibold text-slate-200">
                {isSimulation
                  ? "VIRTUAL AI SENTRY (60 FPS SIMULATOR)"
                  : isCameraActive
                  ? "LIVE WEBCAM STREAM (60 FPS)"
                  : "FEED OFFLINE"}
              </span>
            </div>

            {/* Quick overlay toggles */}
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-800 text-[11px]">
              <button
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    camera: { ...settings.camera, showSkeleton: !settings.camera.showSkeleton },
                  })
                }
                className={`px-1.5 py-0.5 rounded font-medium transition-all ${
                  settings.camera.showSkeleton ? "bg-emerald-500/20 text-emerald-300 font-bold" : "text-slate-400"
                }`}
              >
                Skeleton
              </button>
              <button
                onClick={() =>
                  onUpdateSettings({
                    ...settings,
                    camera: { ...settings.camera, mirrored: !settings.camera.mirrored },
                  })
                }
                className={`px-1.5 py-0.5 rounded font-medium transition-all ${
                  settings.camera.mirrored ? "bg-emerald-500/20 text-emerald-300 font-bold" : "text-slate-400"
                }`}
              >
                Mirror
              </button>
              <button
                onClick={toggleFullscreen}
                className="p-1 text-slate-400 hover:text-white"
                title="Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Video element and Canvas HUD */}
          <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
            {/* Real Video Element */}
            <video
              id="posture-webcam-video"
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                isCameraActive && !isSimulation && !cameraError ? "opacity-90" : "opacity-0"
              } ${settings.camera.mirrored ? "scale-x-[-1]" : ""}`}
            />

            {/* Real-time AI Skeleton & Landmark Overlay Canvas */}
            <canvas
              id="posture-overlay-canvas"
              ref={canvasRef}
              width={640}
              height={480}
              className={`absolute inset-0 w-full h-full pointer-events-none z-10 transition-opacity duration-300 ${
                isCameraActive && settings.camera.showSkeleton ? "opacity-100" : "opacity-0"
              } ${settings.camera.mirrored ? "scale-x-[-1]" : ""}`}
            />

            {/* Offline / Error / Permission Denied State */}
            {(!isCameraActive || cameraError) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 text-center z-10 bg-[#05070A]/95 overflow-y-auto">
                {cameraError ? (
                  <div className="glass-card max-w-lg w-full rounded-3xl p-6 sm:p-7 shadow-2xl backdrop-blur-2xl border border-rose-500/35 space-y-5 my-auto animate-in fade-in zoom-in-95 duration-200">
                    {/* Status Pill & Error Code */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-mono-code font-bold">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                        <span>CAMERA ACCESS RESTRICTED</span>
                      </span>
                      <span className="text-[10px] font-mono-code text-slate-400">Error 0xCAM_BLOCKED</span>
                    </div>

                    {/* ShieldAlert Visual & Concise Explanation */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-400 flex items-center justify-center shrink-0 shadow-lg">
                        <ShieldAlert className="w-7 h-7" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-heading text-lg sm:text-xl font-bold text-white tracking-tight">
                          Webcam Permission Required
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {cameraError || "Camera permission is blocked or unavailable. Grant webcam access to enable on-device real-time posture analysis."}
                        </p>
                      </div>
                    </div>

                    {/* Primary & Secondary Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                      <button
                        onClick={() => setIsGuideModalOpen(true)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        title="Open step-by-step browser permissions guide"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        <span>Fix Camera Access</span>
                      </button>

                      <button
                        onClick={onStartSimulation}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        title="Test all features with 60 FPS simulated biomechanics"
                      >
                        <Bot className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Virtual Sentry</span>
                      </button>

                      <button
                        onClick={onRetryCamera}
                        className="w-full px-3 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                        title="Re-request camera stream"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Retry Feed</span>
                      </button>
                    </div>

                    {/* Inline Quick-Steps Collapsible */}
                    <div className="pt-1 border-t border-slate-800/80">
                      <button
                        onClick={() => setShowPermissionGuide(!showPermissionGuide)}
                        className="text-xs text-slate-400 hover:text-emerald-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer py-1"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="font-medium">
                          {showPermissionGuide ? "Hide Quick Troubleshooting" : "Show 3-Step Quick Fix"}
                        </span>
                        <ChevronRight
                          className={`w-3 h-3 transition-transform ${
                            showPermissionGuide ? "rotate-90" : ""
                          }`}
                        />
                      </button>

                      {showPermissionGuide && (
                        <div className="mt-2.5 p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 text-left text-xs text-slate-300 space-y-2 animate-in fade-in">
                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono-code font-bold flex items-center justify-center shrink-0 text-[10px] border border-emerald-500/30">
                              1
                            </span>
                            <span className="text-[11px]">
                              Click the <strong>Lock / Tune icon</strong> at the left of your browser URL bar.
                            </span>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono-code font-bold flex items-center justify-center shrink-0 text-[10px] border border-emerald-500/30">
                              2
                            </span>
                            <span className="text-[11px]">
                              Toggle <strong>Camera</strong> to <strong>Allow</strong> (or unblock).
                            </span>
                          </div>

                          <div className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono-code font-bold flex items-center justify-center shrink-0 text-[10px] border border-emerald-500/30">
                              3
                            </span>
                            <span className="text-[11px]">
                              Click <strong>Retry Feed</strong> or refresh this browser tab.
                            </span>
                          </div>

                          <div className="pt-1.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                            <span>Using Safari, Edge, or Firefox?</span>
                            <button
                              onClick={() => setIsGuideModalOpen(true)}
                              className="text-emerald-400 hover:underline font-bold cursor-pointer"
                            >
                              Open Full Guide &rarr;
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-md space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                      <Video className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-heading text-xl font-bold text-white">Posture Sentry Ready</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        Track live biomechanical angles and protect your spinal alignment with zero lag and 100% local privacy.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <button
                        onClick={onToggleCamera}
                        className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Start Webcam Feed</span>
                      </button>

                      <button
                        onClick={onStartSimulation}
                        className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Bot className="w-4 h-4 text-emerald-400" />
                        <span>Virtual AI Sentry</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Holographic scanning scanline */}
            {isCameraActive && (
              <div className="absolute inset-x-0 h-0.5 ai-scan-line pointer-events-none z-10" />
            )}
          </div>

          {/* Bottom Live Telemetry Strip */}
          <div className="p-3 bg-slate-950/80 backdrop-blur-md border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 z-20">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-slate-300">Local Sandbox (Private)</span>
              </span>
              <span className="hidden sm:inline-block">
                Alert Delay: <strong className="text-emerald-400">{settings.alerts.delaySeconds}s</strong>
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono-code">
              <span>
                Distance Ratio: <strong className="text-slate-200">{metrics.distanceRatio}x</strong>
              </span>
              <span>
                Shoulder Angle: <strong className="text-slate-200">{metrics.shoulderAngleDeg}°</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Live Biometric Gauges & Posture Diagnostics */}
        <div className="lg:col-span-4 space-y-4">
          {/* Posture Score Ring Card */}
          <div className="bg-[#0B0F1A] rounded-2xl p-5 border border-slate-800 flex items-center justify-between shadow-xl">
            <div>
              <span className="text-xs font-bold text-slate-400 font-mono-code uppercase">
                Current Alignment
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className={`font-heading text-4xl font-extrabold ${getScoreColor(metrics.score).split(" ")[0]}`}>
                  {isCameraActive ? metrics.score : "--"}
                </span>
                <span className="text-xs text-slate-400">/ 100 Score</span>
              </div>
              <div className="text-xs text-slate-300 mt-1 font-medium">
                {isCameraActive ? metrics.statusLabel : "Awaiting Camera"}
              </div>
            </div>

            {/* Circular SVG Gauge */}
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="stroke-slate-800"
                  strokeWidth="3.5"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`${getScoreColor(metrics.score).split(" ")[1]} transition-all duration-500`}
                  strokeDasharray={`${isCameraActive ? metrics.score : 0}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <Shield className="w-6 h-6 text-slate-400 absolute" />
            </div>
          </div>

          {/* Diagnostic Metrics Matrix */}
          <div className="bg-[#0B0F1A] rounded-2xl p-5 border border-slate-800 space-y-3.5 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-emerald-400" />
              Biomechanical Diagnostics
            </h4>

            {/* 1. Neck Alignment */}
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Neck / Cervical Angle</span>
                <span className="font-mono-code font-semibold text-slate-200">
                  {isCameraActive ? `${Math.abs(metrics.neckForwardAngle)}°` : "--"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    Math.abs(metrics.neckForwardAngle) <= 6
                      ? "bg-emerald-500"
                      : Math.abs(metrics.neckForwardAngle) <= 12
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(10, 100 - Math.abs(metrics.neckForwardAngle) * 6))}%` }}
                />
              </div>
            </div>

            {/* 2. Shoulder Symmetry */}
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Shoulder Symmetry</span>
                <span className="font-mono-code font-semibold text-slate-200">
                  {isCameraActive ? `${Math.abs(metrics.shoulderAngleDeg)}° tilt` : "--"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    Math.abs(metrics.shoulderAngleDeg) <= 3
                      ? "bg-emerald-500"
                      : Math.abs(metrics.shoulderAngleDeg) <= 6
                      ? "bg-amber-500"
                      : "bg-rose-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(10, 100 - Math.abs(metrics.shoulderAngleDeg) * 10))}%` }}
                />
              </div>
            </div>

            {/* 3. Screen Distance Ratio */}
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Screen Distance</span>
                <span className="font-mono-code font-semibold text-slate-200">
                  {isCameraActive ? `${metrics.distanceRatio}x optimal` : "--"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    metrics.distanceRatio >= 0.85 && metrics.distanceRatio <= 1.2
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                  }`}
                  style={{
                    width: `${Math.min(100, Math.max(10, 100 - Math.abs(1 - metrics.distanceRatio) * 120))}%`,
                  }}
                />
              </div>
            </div>

            {/* 4. Spine Verticality */}
            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Spine Verticality</span>
                <span className="font-mono-code font-semibold text-slate-200">
                  {isCameraActive ? `${metrics.spineVerticality}%` : "--"}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${isCameraActive ? metrics.spineVerticality : 0}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Interactive Camera Permission Guide Modal */}
      <CameraGuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
        onRetryCamera={onRetryCamera}
        onStartSimulation={onStartSimulation}
        errorMessage={cameraError}
      />
    </div>
  );
};
