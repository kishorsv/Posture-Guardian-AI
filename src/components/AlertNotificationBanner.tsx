import React from "react";
import { AlertTriangle, ArrowUp, X } from "lucide-react";
import { PostureMetrics } from "../types/posture";

interface AlertNotificationBannerProps {
  metrics: PostureMetrics;
  onDismiss: () => void;
  onSitUp: () => void;
}

export const AlertNotificationBanner: React.FC<AlertNotificationBannerProps> = ({
  metrics,
  onDismiss,
  onSitUp,
}) => {
  if (
    metrics.status === "excellent" ||
    metrics.status === "good" ||
    metrics.status === "calibrating" ||
    metrics.status === "no_user_detected"
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)] animate-in slide-in-from-bottom-5 fade-in duration-300">
      <div className="bg-[#0B0F1A] rounded-[24px] p-4 sm:p-5 border border-rose-500/50 shadow-2xl shadow-rose-500/10 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-heading font-bold text-sm text-white">
                  {metrics.statusLabel}
                </h4>
                <span className="text-[10px] font-mono-code font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  {metrics.score}%
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {metrics.correctionInstruction}
              </p>
            </div>
          </div>

          <button
            onClick={onDismiss}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Correction Button */}
        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            onClick={onDismiss}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-medium border border-slate-800"
          >
            Dismiss
          </button>
          <button
            onClick={onSitUp}
            className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md flex items-center gap-1.5 transition-all"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>I Sat Up Tall</span>
          </button>
        </div>
      </div>
    </div>
  );
};
