import React from "react";
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Award,
  Trash2,
  X,
  Clock,
  Shield,
} from "lucide-react";
import { PostureEvent } from "../types/posture";

interface NotificationCenterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  events: PostureEvent[];
  onClearEvents: () => void;
}

export const NotificationCenterDrawer: React.FC<NotificationCenterDrawerProps> = ({
  isOpen,
  onClose,
  events,
  onClearEvents,
}) => {
  if (!isOpen) return null;

  const formatTime = (timestamp: number) => {
    const d = new Date(timestamp);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case "slouch":
      case "forward_head":
      case "shoulder_tilt":
      case "too_close":
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case "corrected":
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case "break_taken":
        return <Flame className="w-4 h-4 text-cyan-400" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[#0B0F1A] border-l border-slate-800 shadow-2xl p-6 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-heading text-base font-bold text-white">
                  Notification Center
                </h3>
                <span className="text-[11px] text-slate-400">
                  {events.length} posture events logged today
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Event Stream */}
          <div className="space-y-2.5 overflow-y-auto max-h-[calc(100vh-210px)] pr-1">
            {events.length === 0 ? (
              <div className="text-center py-16 space-y-2">
                <Shield className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="text-sm font-semibold text-slate-300">No Posture Alerts</p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  You've maintained pristine alignment during your active working sessions.
                </p>
              </div>
            ) : (
              events.slice(0, 30).map((evt) => (
                <div
                  key={evt.id}
                  className="p-3.5 rounded-2xl bg-slate-900/50 border border-slate-800/80 hover:border-slate-700 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getEventIcon(evt.type)}
                      <span className="text-xs font-bold text-slate-200">
                        {evt.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono-code text-slate-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatTime(evt.timestamp)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed pl-6">
                    {evt.description}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer Actions */}
        {events.length > 0 && (
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={onClearEvents}
              className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1.5 font-medium"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Notifications</span>
            </button>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
