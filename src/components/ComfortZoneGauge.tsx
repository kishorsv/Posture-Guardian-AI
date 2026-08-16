import React from "react";
import { Shield, ShieldAlert, ShieldCheck, AlertCircle } from "lucide-react";
import { PostureMetrics } from "../types/posture";
import { smartAlertEngine } from "../services/smartAlertEngine";

interface ComfortZoneGaugeProps {
  metrics: PostureMetrics;
  isCameraActive: boolean;
  delaySeconds: number;
}

export const ComfortZoneGauge: React.FC<ComfortZoneGaugeProps> = ({
  metrics,
  isCameraActive,
  delaySeconds,
}) => {
  const zoneState = smartAlertEngine.getZoneState();
  const isGood = metrics.score >= 75;
  const isModerate = metrics.score >= 60 && metrics.score < 75;
  const isCritical = metrics.score < 60;

  // Determine current active zone
  let activeZone: "comfort" | "attention" | "correction" = "comfort";
  if (!isCameraActive) {
    activeZone = "comfort";
  } else if (zoneState.zone === "correction" || isCritical) {
    activeZone = "correction";
  } else if (zoneState.zone === "attention" || isModerate) {
    activeZone = "attention";
  }

  return (
    <div className="bg-[#0B0F1A] border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono-code">
            Smart Tolerance Zone
          </span>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono-code font-bold">
            Adaptive
          </span>
        </div>

        <div className="text-[11px] text-slate-400">
          Delay: <span className="text-emerald-400 font-bold">{delaySeconds}s</span>
        </div>
      </div>

      {/* 3-Segment Tolerance Bar */}
      <div className="grid grid-cols-3 gap-2">
        {/* 1. Green: Comfort Zone */}
        <div
          className={`p-2.5 rounded-xl border transition-all duration-300 ${
            activeZone === "comfort"
              ? "bg-emerald-500/15 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
              : "bg-slate-900/40 border-slate-800/60 opacity-50"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Comfort</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Natural movement & balance. No alerts.
          </p>
        </div>

        {/* 2. Yellow: Attention Zone */}
        <div
          className={`p-2.5 rounded-xl border transition-all duration-300 ${
            activeZone === "attention"
              ? "bg-amber-500/15 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
              : "bg-slate-900/40 border-slate-800/60 opacity-50"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" />
              <span>Attention</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            {activeZone === "attention"
              ? `Tracking (${zoneState.secondsInAttention}s / ${delaySeconds}s)`
              : "Temporary shift under observation"}
          </p>
        </div>

        {/* 3. Red: Correction Zone */}
        <div
          className={`p-2.5 rounded-xl border transition-all duration-300 ${
            activeZone === "correction"
              ? "bg-rose-500/15 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
              : "bg-slate-900/40 border-slate-800/60 opacity-50"
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold text-rose-400 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Correction</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Sustained posture deviation. Cue sent.
          </p>
        </div>
      </div>

      {/* Dynamic Zone Insight */}
      <div className="text-[11px] text-slate-400 bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span>
            {activeZone === "comfort"
              ? "Posture is in the healthy comfort zone. Micro-movements are allowed."
              : activeZone === "attention"
              ? `Posture has moved out of comfort. Will alert in ${Math.max(0, delaySeconds - zoneState.secondsInAttention)}s if uncorrected.`
              : "Correction signal triggered. Realign neck and relax shoulders to reset."}
          </span>
        </div>
      </div>
    </div>
  );
};
