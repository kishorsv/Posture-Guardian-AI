import React, { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  ChevronRight,
  Coffee,
  HeartPulse,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { soundService } from "../services/soundService";
import confetti from "canvas-confetti";

interface BreakReminderOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BreakReminderOverlay: React.FC<BreakReminderOverlayProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeStretchIdx, setActiveStretchIdx] = useState(0);
  const [countdown, setCountdown] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const stretches = [
    {
      title: "Double Chin Neck Tucks",
      target: "Deep cervical flexors & suboccipitals",
      instructions: "Look straight ahead and gently glide your chin straight backward like making a double chin. Hold for 5 seconds, release, repeat.",
      duration: 30,
      visual: "chin_tuck",
    },
    {
      title: "Shoulder Blade Retractions",
      target: "Rhomboids & middle trapezius",
      instructions: "Pull your shoulder blades back and down together as if squeezing a pencil between them. Breathe deeply.",
      duration: 30,
      visual: "shoulder_roll",
    },
    {
      title: "Seated Chest Opener",
      target: "Pectoralis major & anterior deltoids",
      instructions: "Interlace your fingers behind your lower back, straighten arms gently, and lift chest towards the ceiling.",
      duration: 30,
      visual: "chest_opener",
    },
    {
      title: "Gentle Seated Spinal Twist",
      target: "Thoracic spine rotation & lower lumbar",
      instructions: "Place your right hand on your left knee and gently rotate your upper torso to the left. Hold for 15s, then switch sides.",
      duration: 30,
      visual: "spinal_twist",
    },
  ];

  useEffect(() => {
    if (isOpen) {
      setCountdown(30);
      setIsTimerRunning(true);
    }
  }, [isOpen, activeStretchIdx]);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && countdown > 0) {
      interval = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && isTimerRunning) {
      soundService.play("success", 0.5);
      setIsTimerRunning(false);
      confetti({ particleCount: 35, spread: 50 });
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, countdown]);

  if (!isOpen) return null;

  const currentStretch = stretches[activeStretchIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-2xl overflow-hidden bg-slate-950/95">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1 mb-6">
          <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono-code font-bold uppercase">
            <Coffee className="w-3.5 h-3.5" />
            <span>30-Second Micro Movement Break</span>
          </div>
          <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
            Rest & Reset Your Spine
          </h3>
          <p className="text-xs text-slate-400">
            A quick 30-second decompression cycle restores spinal disc hydration and resets postural awareness.
          </p>
        </div>

        {/* Stretch Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-4">
          {stretches.map((s, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveStretchIdx(idx);
                setCountdown(30);
                setIsTimerRunning(true);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeStretchIdx === idx
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold"
                  : "bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              Stretch {idx + 1}
            </button>
          ))}
        </div>

        {/* Stretch Card */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-heading text-lg font-bold text-white">
                {currentStretch.title}
              </h4>
              <span className="text-[11px] text-cyan-300 font-mono-code block">
                Target: {currentStretch.target}
              </span>
            </div>

            {/* Countdown Badge */}
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-heading font-extrabold text-xl flex items-center justify-center font-mono-code">
              {countdown}s
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
            {currentStretch.instructions}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-3 pt-6">
          <button
            onClick={() => {
              if (activeStretchIdx < stretches.length - 1) {
                setActiveStretchIdx((prev) => prev + 1);
              } else {
                setActiveStretchIdx(0);
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-all"
          >
            Next Stretch
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            Finished • Back to Work
          </button>
        </div>
      </div>
    </div>
  );
};
