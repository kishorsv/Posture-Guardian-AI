import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Award,
  Bell,
  Bot,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Globe,
  HeartPulse,
  History,
  Home,
  LayoutDashboard,
  Layers,
  Lock,
  Menu,
  Play,
  RotateCcw,
  Settings,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  User,
  Video,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import {
  Achievement,
  AppSettings,
  CalibrationData,
  DailyAnalytics,
  FocusActivity,
  FocusSessionState,
  Goal,
  PoseLandmarks,
  PostureEvent,
  PostureMetrics,
  UserProfile,
} from "./types/posture";
import { storageService } from "./services/storageService";
import { poseEngine, SimulationPreset } from "./services/poseDetectionEngine";
import { smartAlertEngine } from "./services/smartAlertEngine";
import { soundService } from "./services/soundService";

// Views & Components
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { LandingPage } from "./components/LandingPage";
import { DashboardView } from "./components/DashboardView";
import { PostureMonitorView } from "./components/PostureMonitorView";
import { FocusSessionView } from "./components/FocusSessionView";
import { AnalyticsView } from "./components/AnalyticsView";
import { HistoryTimelineView } from "./components/HistoryTimelineView";
import { GoalsAndGamificationView } from "./components/GoalsAndGamificationView";
import { AICoachView } from "./components/AICoachView";
import { WorkspaceGuideView } from "./components/WorkspaceGuideView";
import { SettingsView } from "./components/SettingsView";
import { CalibrationModal } from "./components/CalibrationModal";
import { AuthModal } from "./components/AuthModal";
import { BreakReminderOverlay } from "./components/BreakReminderOverlay";
import { AlertNotificationBanner } from "./components/AlertNotificationBanner";
import { BackgroundGuardianModal } from "./components/BackgroundGuardianModal";
import { PrivacyCenterModal } from "./components/PrivacyCenterModal";
import { AdminDashboardModal } from "./components/AdminDashboardModal";
import { NotificationCenterDrawer } from "./components/NotificationCenterDrawer";

export const App: React.FC = () => {
  // App Navigation & View State
  const [currentTab, setCurrentTab] = useState<string>("dashboard");
  const [showLanding, setShowLanding] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // User & Settings State (from Storage)
  const [settings, setSettings] = useState<AppSettings>(() => storageService.getSettings());
  const [user, setUser] = useState<UserProfile>(() => storageService.getUser());
  const [goals, setGoals] = useState<Goal[]>(() => storageService.getGoals());
  const [achievements, setAchievements] = useState<Achievement[]>(() => storageService.getAchievements());
  const [events, setEvents] = useState<PostureEvent[]>(() => storageService.getEvents());
  const [analytics, setAnalytics] = useState<DailyAnalytics[]>(() => storageService.getAnalytics());

  // Camera & Detection Engine State
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [isSimulation, setIsSimulation] = useState<boolean>(false);
  const [simulationPreset, setSimulationPreset] = useState<SimulationPreset>("dynamic");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [metrics, setMetrics] = useState<PostureMetrics>({
    score: 94,
    status: "good",
    statusLabel: "Good Alignment",
    confidence: 88,
    neckForwardAngle: 4.2,
    shoulderAngleDeg: 0.8,
    spineVerticality: 96,
    distanceRatio: 1.02,
    isCalibrated: storageService.getCalibration() !== null,
    correctionInstruction: "Maintain your upright posture and relaxed shoulders.",
    lastUpdated: Date.now(),
  });
  const [landmarks, setLandmarks] = useState<PoseLandmarks | null>(null);

  // Modals & Drawers
  const [isCalibrationOpen, setIsCalibrationOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isBreakReminderOpen, setIsBreakReminderOpen] = useState<boolean>(false);
  const [isBackgroundGuardianOpen, setIsBackgroundGuardianOpen] = useState<boolean>(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState<boolean>(false);

  // Active Session Tracking
  const [sessionDurationSec, setSessionDurationSec] = useState<number>(0);
  const [focusSession, setFocusSession] = useState<FocusSessionState>({
    isActive: false,
    isPaused: false,
    activity: "Coding",
    targetMinutes: 25,
    elapsedSeconds: 0,
    goodPostureSeconds: 0,
    averageScore: 94,
    alertsTriggered: 0,
  });

  // Load baseline calibration if exists
  useEffect(() => {
    const cal = storageService.getCalibration();
    if (cal) {
      poseEngine.setCalibration(cal);
    }
  }, []);

  // Subscribe to Pose Engine events
  useEffect(() => {
    poseEngine.onMetricsUpdate = (newMetrics) => {
      setMetrics(newMetrics);

      // Pass metrics to Smart Alert Engine
      smartAlertEngine.processMetrics(newMetrics, settings.alerts, (alertLabel) => {
        // Trigger smart alert sound
        if (settings.alerts.soundEnabled) {
          soundService.play(settings.alerts.soundStyle, settings.alerts.volume);
        }

        // Add history event
        const newEvent: PostureEvent = {
          id: `evt-${Date.now()}`,
          timestamp: Date.now(),
          type:
            newMetrics.status === "forward_head"
              ? "forward_head"
              : newMetrics.status === "slouch_detected"
              ? "slouch"
              : newMetrics.status === "shoulder_imbalance"
              ? "shoulder_tilt"
              : "slouch",
          severity: "alert",
          title: alertLabel,
          description: newMetrics.correctionInstruction,
        };
        const updatedEvents = storageService.saveEvent(newEvent);
        setEvents(updatedEvents);

        // Update focus session alert count if active
        if (focusSession.isActive) {
          setFocusSession((prev) => ({ ...prev, alertsTriggered: prev.alertsTriggered + 1 }));
        }
      });
    };

    poseEngine.onLandmarksUpdate = (newLandmarks) => {
      setLandmarks(newLandmarks);
    };

    return () => {
      poseEngine.stop();
    };
  }, [settings.alerts, focusSession.isActive]);

  // Session Duration Interval
  useEffect(() => {
    let interval: any = null;
    if (isCameraActive || (focusSession.isActive && !focusSession.isPaused)) {
      interval = setInterval(() => {
        setSessionDurationSec((prev) => prev + 1);

        if (focusSession.isActive && !focusSession.isPaused) {
          setFocusSession((prev) => {
            const nextElapsed = prev.elapsedSeconds + 1;
            const isGood = metrics.score >= 80;
            const nextGood = isGood ? prev.goodPostureSeconds + 1 : prev.goodPostureSeconds;
            const newAvg = Math.round(
              (prev.averageScore * prev.elapsedSeconds + metrics.score) / nextElapsed
            );

            // Auto complete session if time reached
            if (nextElapsed >= prev.targetMinutes * 60) {
              soundService.play("success", 0.7);
              setIsBreakReminderOpen(true);
              return {
                ...prev,
                isActive: false,
                elapsedSeconds: nextElapsed,
                goodPostureSeconds: nextGood,
                averageScore: newAvg,
              };
            }

            return {
              ...prev,
              elapsedSeconds: nextElapsed,
              goodPostureSeconds: nextGood,
              averageScore: newAvg,
            };
          });
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCameraActive, focusSession, metrics.score]);

  // Camera start / stop controller
  const handleToggleCamera = async () => {
    if (isCameraActive) {
      poseEngine.stop();
      setIsCameraActive(false);
      setIsSimulation(false);
    } else {
      setCameraError(null);
      const videoEl = document.getElementById("posture-webcam-video") as HTMLVideoElement;
      const canvasEl = document.getElementById("posture-overlay-canvas") as HTMLCanvasElement;

      const result = await poseEngine.start(videoEl, canvasEl);
      if (result.success) {
        setIsCameraActive(true);
        setIsSimulation(result.isSimulated);
        soundService.play("soft", 0.4);
      } else {
        setCameraError(
          result.error ||
            "Camera access was denied. You can enable webcam permissions or launch Virtual AI Sentry (Demo mode)."
        );
        setIsCameraActive(false);
        setIsSimulation(false);
      }
    }
  };

  const handleStartSimulation = () => {
    setCameraError(null);
    poseEngine.startSimulation();
    setIsCameraActive(true);
    setIsSimulation(true);
    soundService.play("soft", 0.4);
  };

  const handleSelectSimulationPreset = (preset: SimulationPreset) => {
    setSimulationPreset(preset);
    poseEngine.setSimulationPreset(preset);
  };

  // Focus Session Handlers
  const handleStartFocus = (activity: FocusActivity, minutes: number) => {
    setFocusSession({
      isActive: true,
      isPaused: false,
      activity,
      targetMinutes: minutes,
      elapsedSeconds: 0,
      goodPostureSeconds: 0,
      averageScore: metrics.score,
      alertsTriggered: 0,
    });
  };

  const handlePauseFocus = () => {
    setFocusSession((prev) => ({ ...prev, isPaused: true }));
  };

  const handleResumeFocus = () => {
    setFocusSession((prev) => ({ ...prev, isPaused: false }));
  };

  const handleStopFocus = () => {
    setFocusSession((prev) => ({ ...prev, isActive: false, isPaused: false }));
  };

  // Settings & Storage Updates
  const handleUpdateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    storageService.saveSettings(newSettings);
  };

  const handleUpdateUser = (newUser: UserProfile) => {
    setUser(newUser);
    storageService.saveUser(newUser);
  };

  const handleUpdateGoals = (newGoals: Goal[]) => {
    setGoals(newGoals);
    storageService.saveGoals(newGoals);
  };

  const handleCalibrationSaved = (data: CalibrationData) => {
    storageService.saveCalibration(data);
    setMetrics((prev) => ({ ...prev, isCalibrated: true }));
    setIsCalibrationOpen(false);
  };

  const handleResetCalibration = () => {
    storageService.resetCalibration();
    setMetrics((prev) => ({ ...prev, isCalibrated: false }));
  };

  const handleClearHistory = () => {
    storageService.clearHistory();
    setEvents([]);
  };

  const handleTriggerTestVisualAlert = () => {
    setMetrics((prev) => ({
      ...prev,
      score: 55,
      status: "slouch_detected",
      statusLabel: "Slouching Detected (Test Alert)",
      correctionInstruction: "Lift chest and pull shoulders gently back into neutral alignment.",
    }));
  };

  const handleManualSitUp = () => {
    setMetrics((prev) => ({
      ...prev,
      score: Math.min(100, prev.score + 15),
      status: "excellent",
      statusLabel: "Posture Corrected",
      correctionInstruction: "Great adjustment! Keep your shoulders relaxed.",
    }));

    const newEvent: PostureEvent = {
      id: `evt-${Date.now()}`,
      timestamp: Date.now(),
      type: "corrected",
      severity: "success",
      title: "Posture Corrected",
      description: "You manually realigned your spine and neck position.",
      durationSeconds: 4,
    };
    const updated = storageService.saveEvent(newEvent);
    setEvents(updated);
    soundService.play("soft", 0.4);
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-[#F8FAFC] flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => {
          setShowLanding(false);
          setCurrentTab(tab);
        }}
        metrics={metrics}
        isCameraActive={isCameraActive}
        onToggleCamera={handleToggleCamera}
        onOpenCalibration={() => setIsCalibrationOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenBackgroundGuardian={() => setIsBackgroundGuardianOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        notificationCount={events.length}
        user={user}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        sessionDurationSec={sessionDurationSec}
        onOpenFocusModal={() => {
          setShowLanding(false);
          setCurrentTab("focus");
        }}
      />

      {/* Landing Page vs Dashboard Core View */}
      {showLanding ? (
        <LandingPage
          onStartPostureCheck={() => {
            setShowLanding(false);
            setCurrentTab("monitor");
            if (!isCameraActive) {
              handleToggleCamera();
            }
          }}
          onExploreFeatures={() => {
            setShowLanding(false);
            setCurrentTab("dashboard");
          }}
          onOpenCoach={() => {
            setShowLanding(false);
            setCurrentTab("coach");
          }}
          onOpenWorkspace={() => {
            setShowLanding(false);
            setCurrentTab("workspace");
          }}
        />
      ) : (
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <Sidebar
            currentTab={currentTab}
            onTabChange={(tab) => setCurrentTab(tab)}
            metrics={metrics}
            isCameraActive={isCameraActive}
            onToggleCamera={handleToggleCamera}
            onOpenCalibration={() => setIsCalibrationOpen(true)}
            onOpenPrivacy={() => setIsPrivacyOpen(true)}
            onOpenAdmin={() => setIsAdminOpen(true)}
            isOpenMobile={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
          />

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-8">
            {/* Mobile Header Menu Trigger */}
            <div className="flex items-center justify-between lg:hidden pb-2 border-b border-slate-800/80">
              <button
                onClick={() => setIsMobileSidebarOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 cursor-pointer"
              >
                <Menu className="w-4 h-4 text-emerald-400" />
                <span>Menu</span>
              </button>

              <button
                onClick={() => setShowLanding(true)}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Landing View</span>
              </button>
            </div>

            {/* Active View Switcher */}
            {currentTab === "dashboard" && (
              <DashboardView
                metrics={metrics}
                isCameraActive={isCameraActive}
                onToggleCamera={handleToggleCamera}
                onNavigateTab={(tab) => setCurrentTab(tab)}
                onOpenCalibration={() => setIsCalibrationOpen(true)}
                onOpenBackgroundGuardian={() => setIsBackgroundGuardianOpen(true)}
                user={user}
                analytics={analytics}
                focusSession={focusSession}
                onSelectActivity={(act) => setFocusSession((prev) => ({ ...prev, activity: act }))}
                onStartFocus={handleStartFocus}
                onPauseFocus={handlePauseFocus}
                onResumeFocus={handleResumeFocus}
                onStopFocus={handleStopFocus}
              />
            )}

            {currentTab === "monitor" && (
              <PostureMonitorView
                metrics={metrics}
                landmarks={landmarks}
                isCameraActive={isCameraActive}
                isSimulation={isSimulation}
                onToggleCamera={handleToggleCamera}
                onStartSimulation={handleStartSimulation}
                onSelectSimulationPreset={handleSelectSimulationPreset}
                currentSimulationPreset={simulationPreset}
                onOpenCalibration={() => setIsCalibrationOpen(true)}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                cameraError={cameraError}
                onRetryCamera={handleToggleCamera}
              />
            )}

            {currentTab === "focus" && (
              <FocusSessionView
                session={focusSession}
                onStartSession={handleStartFocus}
                onPauseSession={handlePauseFocus}
                onResumeSession={handleResumeFocus}
                onStopSession={handleStopFocus}
                metrics={metrics}
                isCameraActive={isCameraActive}
                onToggleCamera={handleToggleCamera}
                onOpenBreakReminder={() => setIsBreakReminderOpen(true)}
              />
            )}

            {currentTab === "analytics" && (
              <AnalyticsView analytics={analytics} metrics={metrics} />
            )}

            {currentTab === "history" && <HistoryTimelineView events={events} />}

            {currentTab === "goals" && (
              <GoalsAndGamificationView
                goals={goals}
                achievements={achievements}
                user={user}
                onUpdateGoals={handleUpdateGoals}
              />
            )}

            {currentTab === "coach" && <AICoachView metrics={metrics} user={user} />}

            {currentTab === "workspace" && <WorkspaceGuideView />}

            {currentTab === "settings" && (
              <SettingsView
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onResetCalibration={handleResetCalibration}
                onClearHistory={handleClearHistory}
                onTriggerTestVisualAlert={handleTriggerTestVisualAlert}
              />
            )}

            {/* Global Medical Disclaimer Footer */}
            <footer className="pt-8 pb-4 border-t border-slate-800/80 text-[11px] text-slate-500 text-center space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-slate-400 font-medium">
                <HeartPulse className="w-3.5 h-3.5 text-emerald-400" />
                <span>Health & Ergonomics Notice</span>
              </div>
              <p>
                Posture Guardian AI provides general posture awareness and productivity guidance. It is not a medical diagnostic tool and does not replace professional medical advice.
              </p>
            </footer>
          </main>
        </div>
      )}

      {/* Floating Smart Alert Banner */}
      <AlertNotificationBanner
        metrics={metrics}
        onDismiss={() => {}}
        onSitUp={handleManualSitUp}
      />

      {/* Modals & Drawers */}
      <CalibrationModal
        isOpen={isCalibrationOpen}
        onClose={() => setIsCalibrationOpen(false)}
        metrics={metrics}
        landmarks={landmarks}
        onCalibrationSaved={handleCalibrationSaved}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onUpdateUser={handleUpdateUser}
      />

      <BreakReminderOverlay
        isOpen={isBreakReminderOpen}
        onClose={() => setIsBreakReminderOpen(false)}
      />

      <BackgroundGuardianModal
        isOpen={isBackgroundGuardianOpen}
        onClose={() => setIsBackgroundGuardianOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        isMonitoring={isCameraActive}
      />

      <PrivacyCenterModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        onClearAllData={() => {
          storageService.clearHistory();
          storageService.resetCalibration();
          setEvents([]);
          setMetrics((prev) => ({ ...prev, isCalibrated: false }));
        }}
      />

      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        metrics={metrics}
        user={user}
        analytics={analytics}
      />

      <NotificationCenterDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        events={events}
        onClearEvents={handleClearHistory}
      />
    </div>
  );
};
export default App;
