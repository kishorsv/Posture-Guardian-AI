export type PostureStatusType =
  | "excellent"
  | "good"
  | "needs_attention"
  | "slouch_detected"
  | "forward_head"
  | "leaning_forward"
  | "leaning_backward"
  | "lateral_tilt"
  | "shoulder_imbalance"
  | "too_close"
  | "out_of_frame"
  | "calibrating"
  | "camera_off";

export interface Point2D {
  x: number; // 0 to 1 normalized
  y: number; // 0 to 1 normalized
  confidence: number;
}

export interface PoseLandmarks {
  nose?: Point2D;
  leftEye?: Point2D;
  rightEye?: Point2D;
  leftEar?: Point2D;
  rightEar?: Point2D;
  leftShoulder?: Point2D;
  rightShoulder?: Point2D;
  neckCenter?: Point2D;
  midShoulder?: Point2D;
  chestCenter?: Point2D;
}

export interface PostureMetrics {
  score: number; // 0 - 100
  status: PostureStatusType;
  statusLabel: string;
  statusColor?: string;
  confidence: number; // 0 - 100%
  shoulderAngleDeg: number; // 0 is horizontal
  neckForwardAngle: number; // angle or offset relative to baseline
  headTiltAngleDeg?: number;
  distanceRatio: number; // 1.0 is normal baseline
  lateralOffset?: number; // -1 to 1 (left/right lean)
  spineVerticality: number; // 0-100%
  correctionInstruction: string;
  isCalibrated: boolean;
  lastUpdated?: number;
  timestamp?: number;
}

export interface CalibrationData {
  baselineNoseY: number;
  baselineShoulderY: number;
  baselineShoulderWidth: number;
  baselineEyeDistance: number;
  baselineNeckLength: number;
  calibratedAt: number;
}

export type FocusActivity =
  | "Coding"
  | "Studying"
  | "Reading"
  | "Writing"
  | "Meeting"
  | "Online Class"
  | "Content Creation"
  | "General Work";

export interface FocusSessionState {
  id?: string;
  activity: FocusActivity;
  targetMinutes: number;
  elapsedSeconds: number;
  isActive: boolean;
  isPaused: boolean;
  scoreHistory?: number[];
  currentScore?: number;
  averageScore: number;
  goodPostureSeconds: number;
  badPostureSeconds?: number;
  alertsTriggered: number;
  startTime?: number;
}

export interface PostureEvent {
  id: string;
  timestamp: number;
  type:
    | "excellent"
    | "slouch"
    | "forward_head"
    | "shoulder_tilt"
    | "screen_close"
    | "corrected"
    | "break_taken"
    | "focus_completed";
  title: string;
  description: string;
  durationSeconds?: number;
  severity: "info" | "warning" | "alert" | "success";
}

export interface DailyAnalytics {
  date: string; // YYYY-MM-DD
  dayLabel: string; // Mon, Tue, etc.
  averageScore: number;
  monitoringMinutes: number;
  goodPosturePercent: number;
  correctionsCount: number;
  longestGoodStreakMin: number;
  alertResponseTimeSec: number;
  sessionsCompleted: number;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: "daily_score" | "focus_time" | "alert_reduction" | "streak";
  targetValue: number;
  currentValue: number;
  unit: string;
  completed: boolean;
  iconName?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName?: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
  category: "streak" | "endurance" | "correction" | "mastery";
}

export type SoundAlertStyle = "soft" | "chime" | "focus" | "bell" | "success" | "break";

export interface AppSettings {
  camera: {
    deviceId: string;
    mirrored: boolean;
    sensitivity: "low" | "medium" | "high";
    showLandmarks: boolean;
    showSkeleton: boolean;
    fpsLimit: number;
  };
  alerts: {
    soundEnabled: boolean;
    soundStyle: SoundAlertStyle;
    volume: number; // 0 to 1
    notificationEnabled: boolean;
    delaySeconds: number; // 10, 20, 30, 60, 120, etc.
    cooldownMinutes: number; // 1 to 10
    visualBanner: boolean;
  };
  focus: {
    defaultDurationMinutes: number;
    breakIntervalMinutes: number;
    autoStartMonitoring: boolean;
    soundOnSessionEnd: boolean;
  };
  appearance: {
    theme: "dark" | "light" | "system";
  };
  privacy: {
    localProcessingOnly: boolean;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  workSetup?: "Laptop Only" | "Laptop + External Monitor" | "Dual Monitors" | "Standing Desk";
  isLoggedIn: boolean;
  streakDays: number;
  totalFocusHours: number;
  totalCorrections: number;
  lifetimeAvgScore: number;
}
