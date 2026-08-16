import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronRight,
  Eye,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { CalibrationData, PoseLandmarks, PostureMetrics } from "../types/posture";
import { poseEngine } from "../services/poseDetectionEngine";
import { soundService } from "../services/soundService";
import confetti from "canvas-confetti";

interface CalibrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  metrics: PostureMetrics;
  landmarks: PoseLandmarks | null;
  onCalibrationSaved: (data: CalibrationData) => void;
}

export const CalibrationModal: React.FC<CalibrationModalProps> = ({
  isOpen,
  onClose,
  metrics,
  landmarks,
  onCalibrationSaved,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isCapturing, setIsCapturing] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(3);
  const [capturedData, setCapturedData] = useState<CalibrationData | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentStep(1);
      setIsCapturing(false);
      setCountdown(3);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const steps = [
    {
      num: 1,
      title: "Sit Naturally As You Work",
      description: "Sit in your normal comfortable working position. Do NOT sit artificially rigid or straight — just as you normally work.",
    },
    {
      num: 2,
      title: "Frame Alignment",
      description: "Ensure your head, neck, and upper torso are visible in the central field of your camera.",
    },
    {
      num: 3,
      title: "Shoulder Baseline",
      description: "Keep both shoulders comfortably visible in the frame in your natural working posture.",
    },
    {
      num: 4,
      title: "Create Natural Comfort Zone",
      description: "Look naturally forward toward your screen while the AI records your individual baseline tolerance.",
    },
  ];

  const handleStartCapture = () => {
    setIsCapturing(true);
    let count = 3;
    setCountdown(count);

    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      soundService.play("soft", 0.4);

      if (count <= 0) {
        clearInterval(timer);
        finishCalibration();
      }
    }, 1000);
  };

  const finishCalibration = () => {
    const noseY = landmarks?.nose?.y ?? 0.35;
    const shoulderY = landmarks?.midShoulder?.y ?? 0.48;
    const shoulderWidth =
      landmarks?.leftShoulder && landmarks?.rightShoulder
        ? Math.abs(landmarks.rightShoulder.x - landmarks.leftShoulder.x)
        : 0.44;
    const eyeDist =
      landmarks?.leftEye && landmarks?.rightEye
        ? Math.abs(landmarks.rightEye.x - landmarks.leftEye.x)
        : 0.12;

    const data: CalibrationData = {
      baselineNoseY: Number(noseY.toFixed(3)),
      baselineShoulderY: Number(shoulderY.toFixed(3)),
      baselineShoulderWidth: Number(shoulderWidth.toFixed(3)),
      baselineEyeDistance: Number(eyeDist.toFixed(3)),
      baselineNeckLength: Number((shoulderY - noseY).toFixed(3)),
      calibratedAt: Date.now(),
    };

    poseEngine.setCalibration(data);
    setCapturedData(data);
    onCalibrationSaved(data);
    setCurrentStep(5);
    setIsCapturing(false);

    soundService.play("success", 0.6);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-700/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="space-y-1.5 mb-6">
          <div className="inline-flex items-center gap-1.5 text-cyan-400 text-xs font-mono-code font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Biometric Setup Wizard</span>
          </div>
          <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
            Posture Baseline Calibration
          </h3>
          <p className="text-xs text-slate-400">
            Calibrate your ideal ergonomic position to tailor posture alerts specifically to your body and chair setup.
          </p>
        </div>

        {/* Step Progress Indicators */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="space-y-1">
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentStep > step || currentStep === 5
                    ? "bg-emerald-400"
                    : currentStep === step
                    ? "bg-cyan-400 animate-pulse"
                    : "bg-slate-800"
                }`}
              />
              <span className="text-[10px] font-mono-code text-slate-400 block text-center">
                Step {step}
              </span>
            </div>
          ))}
        </div>

        {/* Active Step Content */}
        {currentStep <= 4 && (
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-300 font-bold flex items-center justify-center text-sm font-mono-code border border-cyan-500/30">
                  {currentStep}
                </div>
                <div>
                  <h4 className="font-heading text-base font-bold text-white">
                    {steps[currentStep - 1].title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {steps[currentStep - 1].description}
                  </p>
                </div>
              </div>

              {/* Real-time feedback in modal */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs font-mono-code">
                <span className="text-slate-400">Current Confidence:</span>
                <span className={`font-bold ${metrics.confidence > 70 ? "text-emerald-400" : "text-amber-400"}`}>
                  {metrics.confidence}% {metrics.confidence > 70 ? "(Locked)" : "(Adjust Camera)"}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-3 pt-2">
              {currentStep > 1 ? (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-all"
                >
                  Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 4 ? (
                <button
                  onClick={() => setCurrentStep((prev) => prev + 1)}
                  className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 flex items-center gap-1.5 transition-all"
                >
                  <span>Continue</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleStartCapture}
                  disabled={isCapturing}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all"
                >
                  <Zap className="w-4 h-4" />
                  <span>{isCapturing ? `Hold Still (${countdown}s)...` : "Begin Calibration"}</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Step 5: Completed State */}
        {currentStep === 5 && (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <h4 className="font-heading text-xl font-bold text-white">Calibration Complete!</h4>
              <p className="text-xs text-slate-300 mt-1 max-w-sm mx-auto">
                Your sitting posture baseline has been securely saved to local storage. Smart alerts will now use your personalized spine threshold.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-left font-mono-code space-y-1.5 text-slate-400">
              <div className="flex justify-between">
                <span>Baseline Head Height:</span>
                <span className="text-cyan-300 font-semibold">{capturedData?.baselineNoseY}</span>
              </div>
              <div className="flex justify-between">
                <span>Baseline Shoulder Span:</span>
                <span className="text-emerald-300 font-semibold">{capturedData?.baselineShoulderWidth}</span>
              </div>
              <div className="flex justify-between">
                <span>Neck Aspect Ratio:</span>
                <span className="text-indigo-300 font-semibold">{capturedData?.baselineNeckLength}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-400 hover:from-cyan-400 hover:to-emerald-300 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
            >
              Done & Start Monitoring
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
