import {
  Achievement,
  AppSettings,
  CalibrationData,
  DailyAnalytics,
  FocusSessionState,
  Goal,
  PostureEvent,
  UserProfile,
} from "../types/posture";

const SETTINGS_KEY = "posture_guardian_settings";
const USER_KEY = "posture_guardian_user";
const GOALS_KEY = "posture_guardian_goals";
const ACHIEVEMENTS_KEY = "posture_guardian_achievements";
const HISTORY_KEY = "posture_guardian_history";
const ANALYTICS_KEY = "posture_guardian_analytics";
const CALIBRATION_KEY = "posture_guardian_calibration";

export const defaultSettings: AppSettings = {
  camera: {
    deviceId: "default",
    mirrored: true,
    sensitivity: "medium",
    showLandmarks: true,
    showSkeleton: true,
    fpsLimit: 30,
  },
  alerts: {
    soundEnabled: true,
    soundStyle: "chime",
    volume: 0.6,
    notificationEnabled: false,
    delaySeconds: 30,
    cooldownMinutes: 3,
    visualBanner: true,
  },
  focus: {
    defaultDurationMinutes: 25,
    breakIntervalMinutes: 50,
    autoStartMonitoring: true,
    soundOnSessionEnd: true,
  },
  appearance: {
    theme: "dark",
  },
  privacy: {
    localProcessingOnly: true,
  },
};

export const defaultUser: UserProfile = {
  id: "usr-guest-01",
  name: "Alex Rivera",
  email: "alex.rivera@example.com",
  workSetup: "Laptop + External Monitor",
  isLoggedIn: false,
  streakDays: 4,
  totalFocusHours: 14.8,
  totalCorrections: 32,
  lifetimeAvgScore: 89,
};

export const defaultGoals: Goal[] = [
  {
    id: "g1",
    title: "Maintain 85%+ Posture Score",
    description: "Keep your daily average alignment score above 85%",
    category: "daily_score",
    targetValue: 85,
    currentValue: 91,
    unit: "%",
    completed: true,
  },
  {
    id: "g2",
    title: "Complete 2 Deep Focus Sessions",
    description: "Execute two uninterrupted posture-monitored focus sessions",
    category: "focus_time",
    targetValue: 2,
    currentValue: 1,
    unit: "sessions",
    completed: false,
  },
  {
    id: "g3",
    title: "Reduce Posture Alerts to < 5",
    description: "Minimize continuous slouching periods throughout the day",
    category: "alert_reduction",
    targetValue: 5,
    currentValue: 2,
    unit: "alerts",
    completed: true,
  },
  {
    id: "g4",
    title: "60 Minutes of Excellent Alignment",
    description: "Accumulate at least 1 hour of >90% posture score",
    category: "focus_time",
    targetValue: 60,
    currentValue: 48,
    unit: "min",
    completed: false,
  },
];

export const defaultAchievements: Achievement[] = [
  {
    id: "ach-1",
    title: "10-Day Consistency",
    description: "Maintained active posture monitoring for 10 days in a row",
    unlocked: false,
    progress: 4,
    maxProgress: 10,
    category: "streak",
  },
  {
    id: "ach-2",
    title: "1 Hour Excellent Posture",
    description: "Maintained >92% score continuously for 60 consecutive minutes",
    unlocked: true,
    unlockedAt: "Yesterday",
    progress: 60,
    maxProgress: 60,
    category: "endurance",
  },
  {
    id: "ach-3",
    title: "100 Posture Corrections",
    description: "Promptly responded and sat upright following alert cues",
    unlocked: false,
    progress: 32,
    maxProgress: 100,
    category: "correction",
  },
  {
    id: "ach-4",
    title: "Ergonomics Master",
    description: "Completed full 5-step posture calibration & workspace audit",
    unlocked: true,
    unlockedAt: "Today",
    progress: 1,
    maxProgress: 1,
    category: "mastery",
  },
  {
    id: "ach-5",
    title: "Zen Deep Work",
    description: "Finished a 90-minute coding focus session with < 3 alerts",
    unlocked: false,
    progress: 45,
    maxProgress: 90,
    category: "endurance",
  },
];

export const defaultHistoryEvents: PostureEvent[] = [
  {
    id: "evt-01",
    timestamp: Date.now() - 1000 * 60 * 18,
    type: "corrected",
    title: "Posture Corrected",
    description: "Corrected forward head tilt within 4s",
    severity: "success",
    durationSeconds: 4,
  },
  {
    id: "evt-02",
    timestamp: Date.now() - 1000 * 60 * 20,
    type: "forward_head",
    title: "Forward Head Detected",
    description: "Neck reached forward while inspecting code",
    severity: "alert",
  },
  {
    id: "evt-03",
    timestamp: Date.now() - 1000 * 60 * 55,
    type: "focus_completed",
    title: "Focus Session Completed",
    description: "45m Coding block finished with 92% average score",
    severity: "info",
    durationSeconds: 2700,
  },
  {
    id: "evt-04",
    timestamp: Date.now() - 1000 * 60 * 90,
    type: "break_taken",
    title: "Restorative Micro-Break",
    description: "5-minute spinal twist and chest opener stretches",
    severity: "info",
  },
  {
    id: "evt-05",
    timestamp: Date.now() - 1000 * 60 * 140,
    type: "shoulder_tilt",
    title: "Shoulder Imbalance",
    description: "Right shoulder elevated while resting on armrest",
    severity: "alert",
  },
  {
    id: "evt-06",
    timestamp: Date.now() - 1000 * 60 * 141,
    type: "corrected",
    title: "Posture Corrected",
    description: "Shoulders leveled symmetrically",
    severity: "success",
  },
];

export const defaultDailyAnalytics: DailyAnalytics[] = [
  {
    date: "2026-08-11",
    dayLabel: "Mon",
    averageScore: 82,
    monitoringMinutes: 180,
    goodPosturePercent: 79,
    correctionsCount: 14,
    longestGoodStreakMin: 28,
    alertResponseTimeSec: 6.2,
    sessionsCompleted: 3,
  },
  {
    date: "2026-08-12",
    dayLabel: "Tue",
    averageScore: 87,
    monitoringMinutes: 210,
    goodPosturePercent: 84,
    correctionsCount: 11,
    longestGoodStreakMin: 36,
    alertResponseTimeSec: 4.8,
    sessionsCompleted: 4,
  },
  {
    date: "2026-08-13",
    dayLabel: "Wed",
    averageScore: 91,
    monitoringMinutes: 240,
    goodPosturePercent: 89,
    correctionsCount: 8,
    longestGoodStreakMin: 45,
    alertResponseTimeSec: 3.9,
    sessionsCompleted: 4,
  },
  {
    date: "2026-08-14",
    dayLabel: "Thu",
    averageScore: 88,
    monitoringMinutes: 195,
    goodPosturePercent: 86,
    correctionsCount: 9,
    longestGoodStreakMin: 40,
    alertResponseTimeSec: 4.5,
    sessionsCompleted: 3,
  },
  {
    date: "2026-08-15",
    dayLabel: "Today",
    averageScore: 94,
    monitoringMinutes: 140,
    goodPosturePercent: 92,
    correctionsCount: 5,
    longestGoodStreakMin: 52,
    alertResponseTimeSec: 3.2,
    sessionsCompleted: 2,
  },
];

export class StorageService {
  public getSettings(): AppSettings {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings;
    try {
      return { ...defaultSettings, ...JSON.parse(raw) };
    } catch {
      return defaultSettings;
    }
  }

  public saveSettings(settings: AppSettings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  public getUser(): UserProfile {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return defaultUser;
    try {
      return { ...defaultUser, ...JSON.parse(raw) };
    } catch {
      return defaultUser;
    }
  }

  public saveUser(user: UserProfile) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getGoals(): Goal[] {
    const raw = localStorage.getItem(GOALS_KEY);
    if (!raw) return defaultGoals;
    try {
      return JSON.parse(raw);
    } catch {
      return defaultGoals;
    }
  }

  public saveGoals(goals: Goal[]) {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  }

  public getAchievements(): Achievement[] {
    const raw = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (!raw) return defaultAchievements;
    try {
      return JSON.parse(raw);
    } catch {
      return defaultAchievements;
    }
  }

  public saveAchievements(achievements: Achievement[]) {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
  }

  public getEvents(): PostureEvent[] {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return defaultHistoryEvents;
    try {
      return JSON.parse(raw);
    } catch {
      return defaultHistoryEvents;
    }
  }

  public getHistory(): PostureEvent[] {
    return this.getEvents();
  }

  public saveEvent(event: PostureEvent): PostureEvent[] {
    const list = this.getEvents();
    const updated = [event, ...list].slice(0, 80);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  }

  public logEvent(event: PostureEvent): PostureEvent[] {
    return this.saveEvent(event);
  }

  public clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
  }

  public getCalibration(): CalibrationData | null {
    const raw = localStorage.getItem(CALIBRATION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  public saveCalibration(data: CalibrationData) {
    localStorage.setItem(CALIBRATION_KEY, JSON.stringify(data));
  }

  public resetCalibration() {
    localStorage.removeItem(CALIBRATION_KEY);
  }

  public getAnalytics(): DailyAnalytics[] {
    const raw = localStorage.getItem(ANALYTICS_KEY);
    if (!raw) return defaultDailyAnalytics;
    try {
      return JSON.parse(raw);
    } catch {
      return defaultDailyAnalytics;
    }
  }

  public clearAllData() {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(GOALS_KEY);
    localStorage.removeItem(ACHIEVEMENTS_KEY);
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(ANALYTICS_KEY);
    localStorage.removeItem(CALIBRATION_KEY);
  }
}

export const storageService = new StorageService();
