import { AppSettings, PostureEvent, PostureMetrics } from "../types/posture";
import { soundService } from "./soundService";

export interface ActiveAlert {
  id: string;
  type: string;
  title: string;
  message: string;
  instruction: string;
  detectedAt: number;
  triggeredAt: number;
}

export type ComfortZoneState = "comfort" | "attention" | "correction";

export class SmartAlertEngine {
  private badPostureStartTime: number | null = null;
  private lastAlertTriggerTime: number = 0;
  private currentActiveAlert: ActiveAlert | null = null;
  private currentZone: ComfortZoneState = "comfort";
  private zoneProgressPercent: number = 0;
  private secondsInAttention: number = 0;

  // Request native browser notification permission
  public async requestNotificationPermission(): Promise<NotificationPermission> {
    if (!("Notification" in window)) {
      console.warn("Notifications not supported in this environment");
      return "denied";
    }
    try {
      const permission = await Notification.requestPermission();
      return permission;
    } catch (e) {
      console.warn("Error requesting notification permission:", e);
      return "denied";
    }
  }

  // Send native browser notification
  public sendBrowserNotification(title: string, body: string) {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }
    try {
      const notification = new Notification(`Posture Guardian AI: ${title}`, {
        body,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
        tag: "posture-alert",
        silent: true, // Audio handled by WebAudio synthesizer
      });

      notification.onclick = () => {
        window.focus();
        notification.close();
      };

      setTimeout(() => notification.close(), 6000);
    } catch (err) {
      console.warn("Failed to fire browser notification:", err);
    }
  }

  // Test background alert
  public sendTestNotification(): boolean {
    if (!("Notification" in window)) return false;
    if (Notification.permission === "granted") {
      this.sendBrowserNotification(
        "Alert System Active",
        "Your posture guardian is actively observing your alignment. Keep up the good posture!"
      );
      return true;
    }
    return false;
  }

  public getZoneState(): { zone: ComfortZoneState; secondsInAttention: number; progressPercent: number } {
    return {
      zone: this.currentZone,
      secondsInAttention: this.secondsInAttention,
      progressPercent: this.zoneProgressPercent,
    };
  }

  public processMetrics(
    metrics: PostureMetrics,
    alertsConfig: AppSettings["alerts"],
    onTriggerAlert?: (title: string, message: string) => void
  ) {
    const isBadPosture =
      metrics.status === "slouch_detected" ||
      metrics.status === "forward_head" ||
      metrics.status === "shoulder_imbalance" ||
      metrics.status === "too_close" ||
      metrics.status === "lateral_tilt" ||
      metrics.score < 65;

    const now = Date.now();
    const delayMs = (alertsConfig.delaySeconds || 30) * 1000;
    const cooldownMs = (alertsConfig.cooldownMinutes || 3) * 60 * 1000;

    if (!isBadPosture) {
      // Natural return to comfort zone automatically cancels any pending alerts
      if (this.badPostureStartTime !== null) {
        this.badPostureStartTime = null;
      }
      this.currentActiveAlert = null;
      this.currentZone = "comfort";
      this.zoneProgressPercent = 0;
      this.secondsInAttention = 0;
      return;
    }

    if (this.badPostureStartTime === null) {
      this.badPostureStartTime = now;
    }

    const durationBad = now - this.badPostureStartTime;
    const timeSinceLastAlert = now - this.lastAlertTriggerTime;
    this.secondsInAttention = Math.floor(durationBad / 1000);
    this.zoneProgressPercent = Math.min(100, Math.round((durationBad / delayMs) * 100));

    if (durationBad < delayMs) {
      // Yellow: Attention Zone (Observing sustained deviation)
      this.currentZone = "attention";
      return;
    }

    // Red: Correction Zone (Sustained deviation exceeded delay)
    this.currentZone = "correction";

    if (timeSinceLastAlert >= cooldownMs && !this.currentActiveAlert) {
      this.lastAlertTriggerTime = now;

      let title = "Posture Check";
      if (metrics.status === "slouch_detected") {
        title = "Slouching Detected";
      } else if (metrics.status === "forward_head") {
        title = "Forward Head Deviation";
      } else if (metrics.status === "shoulder_imbalance") {
        title = "Shoulder Asymmetry";
      } else if (metrics.status === "too_close") {
        title = "Screen Proximity Alert";
      }

      this.currentActiveAlert = {
        id: `alert-${now}`,
        type: metrics.status,
        title,
        message: metrics.correctionInstruction,
        instruction: metrics.correctionInstruction,
        detectedAt: this.badPostureStartTime,
        triggeredAt: now,
      };

      // 1. Native browser notification for background tab awareness
      if (alertsConfig.notificationEnabled) {
        this.sendBrowserNotification(
          title,
          "Your posture has moved outside your comfort zone. Take a moment to reset your alignment."
        );
      }

      // 2. Callback for visual floating banner & audio
      if (onTriggerAlert) {
        onTriggerAlert(title, metrics.correctionInstruction);
      }
    }
  }

  public dismissAlert() {
    this.currentActiveAlert = null;
    this.badPostureStartTime = null;
    this.currentZone = "comfort";
    this.zoneProgressPercent = 0;
    this.secondsInAttention = 0;
  }
}

export const smartAlertEngine = new SmartAlertEngine();
export const alertEngine = smartAlertEngine;

