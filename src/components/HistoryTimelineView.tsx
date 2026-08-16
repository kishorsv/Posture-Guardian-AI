import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Coffee,
  Filter,
  History,
  Shield,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import { PostureEvent } from "../types/posture";

interface HistoryTimelineViewProps {
  events: PostureEvent[];
}

export const HistoryTimelineView: React.FC<HistoryTimelineViewProps> = ({ events }) => {
  const [filterType, setFilterType] = useState<string>("all");

  const filteredEvents = events.filter((e) => {
    if (filterType === "all") return true;
    if (filterType === "alerts") return e.severity === "alert" || e.severity === "warning";
    if (filterType === "corrections") return e.type === "corrected";
    if (filterType === "sessions") return e.type === "focus_completed" || e.type === "break_taken";
    return true;
  });

  const getEventIcon = (event: PostureEvent) => {
    switch (event.type) {
      case "corrected":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case "slouch":
      case "forward_head":
      case "shoulder_tilt":
      case "screen_close":
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      case "focus_completed":
        return <Timer className="w-4 h-4 text-cyan-400" />;
      case "break_taken":
        return <Coffee className="w-4 h-4 text-indigo-400" />;
      default:
        return <Shield className="w-4 h-4 text-slate-400" />;
    }
  };

  const formatTimestamp = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-mono-code font-bold uppercase">
            <History className="w-3.5 h-3.5" />
            <span>Telemetry Timeline</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Posture Event History
          </h2>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setFilterType("all")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === "all"
                ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setFilterType("alerts")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === "alerts"
                ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Alerts
          </button>
          <button
            onClick={() => setFilterType("corrections")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === "corrections"
                ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Corrections
          </button>
          <button
            onClick={() => setFilterType("sessions")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filterType === "sessions"
                ? "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Sessions & Breaks
          </button>
        </div>
      </div>

      {/* Timeline List */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-6">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            No posture events found matching this filter.
          </div>
        ) : (
          <div className="relative pl-6 border-l-2 border-slate-800 space-y-6">
            {filteredEvents.map((evt) => (
              <div key={evt.id} className="relative group">
                {/* Timeline Dot */}
                <div
                  className={`absolute -left-[31px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border ${
                    evt.severity === "alert"
                      ? "bg-rose-950 border-rose-500/40"
                      : evt.severity === "success"
                      ? "bg-emerald-950 border-emerald-500/40"
                      : "bg-slate-900 border-slate-700"
                  }`}
                >
                  {getEventIcon(evt)}
                </div>

                <div className="glass-card rounded-xl p-4 border border-slate-800/80 group-hover:border-slate-700 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-white">{evt.title}</h4>
                      <span
                        className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded uppercase ${
                          evt.severity === "alert"
                            ? "bg-rose-500/10 text-rose-300 border border-rose-500/20"
                            : evt.severity === "success"
                            ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                            : "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                        }`}
                      >
                        {evt.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{evt.description}</p>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono-code text-slate-400 shrink-0">
                    {evt.durationSeconds && (
                      <span className="text-emerald-400 font-semibold">
                        ⏱️ {evt.durationSeconds}s
                      </span>
                    )}
                    <span>{formatTimestamp(evt.timestamp)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
