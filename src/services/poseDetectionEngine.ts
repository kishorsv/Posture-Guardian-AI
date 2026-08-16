import { CalibrationData, PoseLandmarks, PostureMetrics, PostureStatusType } from "../types/posture";

export type SimulationPreset = "good" | "slouch" | "forward_head" | "shoulder_tilt" | "dynamic";

export class PoseDetectionEngine {
  private videoElement: HTMLVideoElement | null = null;
  private canvasElement: HTMLCanvasElement | null = null;
  private mediaStream: MediaStream | null = null;
  private animFrameId: number | null = null;
  private isRunning: boolean = false;
  private calibration: CalibrationData | null = null;
  private sensitivity: "low" | "medium" | "high" = "medium";

  public isSimulationMode: boolean = false;
  public simulationPreset: SimulationPreset = "dynamic";

  public onMetricsUpdate: ((metrics: PostureMetrics) => void) | null = null;
  public onLandmarksUpdate: ((landmarks: PoseLandmarks | null) => void) | null = null;

  // Smoothing buffers
  private smoothedScore: number = 94;
  private smoothedShoulderAngle: number = 0;
  private smoothedNeckOffset: number = 0;
  private smoothedDistanceRatio: number = 1.0;
  private smoothedLateralOffset: number = 0;
  private smoothedHeadTilt: number = 0;

  // Internal synthetic/optical tracker state
  private lastFacePos = { x: 0.5, y: 0.35, width: 0.28, height: 0.36 };
  private frameCount = 0;

  constructor() {
    const saved = localStorage.getItem("posture_guardian_calibration");
    if (saved) {
      try {
        this.calibration = JSON.parse(saved);
      } catch (e) {
        console.warn("Failed to parse calibration:", e);
      }
    }
  }

  public setSensitivity(sensitivity: "low" | "medium" | "high") {
    this.sensitivity = sensitivity;
  }

  public setCalibration(data: CalibrationData) {
    this.calibration = data;
    localStorage.setItem("posture_guardian_calibration", JSON.stringify(data));
  }

  public getCalibration(): CalibrationData | null {
    return this.calibration;
  }

  public clearCalibration() {
    this.calibration = null;
    localStorage.removeItem("posture_guardian_calibration");
  }

  public setSimulationPreset(preset: SimulationPreset) {
    this.simulationPreset = preset;
  }

  public async start(
    video?: HTMLVideoElement | null,
    canvas?: HTMLCanvasElement | null,
    forceSimulation: boolean = false
  ): Promise<{ success: boolean; isSimulated: boolean; error?: string }> {
    this.videoElement = video || (document.getElementById("posture-webcam-video") as HTMLVideoElement);
    this.canvasElement = canvas || (document.getElementById("posture-overlay-canvas") as HTMLCanvasElement);

    if (forceSimulation) {
      this.startSimulation();
      return { success: true, isSimulated: true };
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Webcam API not supported in this environment");
      }

      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user",
        },
        audio: false,
      });

      if (this.videoElement) {
        this.videoElement.srcObject = this.mediaStream;
        await this.videoElement.play();
      }

      this.isSimulationMode = false;
      this.isRunning = true;
      this.loop();
      return { success: true, isSimulated: false };
    } catch (err: any) {
      console.warn("Camera initialization notice:", err);
      let errorMsg = "Failed to access webcam.";

      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError" || err.message?.includes("Permission denied")) {
        errorMsg = "Camera access was denied by your browser. You can grant permissions in the browser URL bar or use Virtual AI Sentry mode.";
      } else if (err.name === "NotFoundError" || err.name === "DevicesNotFoundError") {
        errorMsg = "No physical camera device was detected on your system.";
      } else if (err.name === "NotReadableError" || err.name === "TrackStartError") {
        errorMsg = "Camera is currently in use by another application.";
      }

      return {
        success: false,
        isSimulated: false,
        error: errorMsg,
      };
    }
  }

  public startSimulation(canvas?: HTMLCanvasElement | null) {
    this.stop();
    this.canvasElement = canvas || this.canvasElement || (document.getElementById("posture-overlay-canvas") as HTMLCanvasElement);
    this.isSimulationMode = true;
    this.isRunning = true;
    this.loop();
  }

  public stop() {
    this.isRunning = false;
    this.isSimulationMode = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }
    if (this.videoElement) {
      this.videoElement.srcObject = null;
    }
  }

  public getIsRunning(): boolean {
    return this.isRunning;
  }

  private loop = () => {
    if (!this.isRunning) return;

    if (this.isSimulationMode) {
      this.processSimulationFrame();
    } else if (this.videoElement && this.videoElement.readyState >= 2) {
      this.processRealFrame();
    } else {
      if (this.onMetricsUpdate) {
        this.onMetricsUpdate({
          score: 0,
          status: "camera_off",
          statusLabel: "Connecting...",
          statusColor: "text-slate-400",
          confidence: 0,
          shoulderAngleDeg: 0,
          neckForwardAngle: 0,
          headTiltAngleDeg: 0,
          distanceRatio: 1.0,
          lateralOffset: 0,
          spineVerticality: 100,
          correctionInstruction: "Please ensure camera permissions are allowed or use Virtual Sentry.",
          isCalibrated: !!this.calibration,
          timestamp: Date.now(),
        });
      }
    }

    this.animFrameId = requestAnimationFrame(this.loop);
  };

  private processRealFrame() {
    if (!this.videoElement || !this.canvasElement) return;

    const video = this.videoElement;
    const canvas = this.canvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    if (width === 0 || height === 0) return;

    this.frameCount++;
    const landmarks = this.estimatePoseLandmarks(video, width, height);
    const metrics = this.evaluatePosture(landmarks);

    this.renderHUD(ctx, width, height, landmarks, metrics, false);

    if (this.onMetricsUpdate) {
      this.onMetricsUpdate(metrics);
    }
    if (this.onLandmarksUpdate) {
      this.onLandmarksUpdate(landmarks);
    }
  }

  private processSimulationFrame() {
    this.canvasElement = this.canvasElement || (document.getElementById("posture-overlay-canvas") as HTMLCanvasElement);
    if (!this.canvasElement) return;

    const canvas = this.canvasElement;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width || 640;
    const height = canvas.height || 480;
    if (width === 0 || height === 0) return;

    this.frameCount++;
    const t = this.frameCount * 0.03;

    let targetNoseY = 0.35;
    let targetNoseX = 0.5;
    let targetShoulderAngle = 0;
    let shoulderSpan = 0.44;

    switch (this.simulationPreset) {
      case "good":
        targetNoseX = 0.5 + Math.sin(t * 0.5) * 0.008;
        targetNoseY = 0.34 + Math.cos(t * 0.6) * 0.006;
        targetShoulderAngle = Math.sin(t * 0.4) * 0.5;
        break;

      case "slouch":
        targetNoseX = 0.5;
        targetNoseY = 0.43 + Math.sin(t * 0.8) * 0.01;
        targetShoulderAngle = 1.2;
        shoulderSpan = 0.40;
        break;

      case "forward_head":
        targetNoseX = 0.5;
        targetNoseY = 0.39;
        shoulderSpan = 0.52; // Closer to screen
        break;

      case "shoulder_tilt":
        targetNoseX = 0.53;
        targetNoseY = 0.36;
        targetShoulderAngle = 7.5 + Math.sin(t) * 1.5;
        break;

      case "dynamic":
      default:
        // Periodically transitions between optimal and slight slouching cycles for realistic preview
        const cycle = Math.sin(t * 0.15);
        if (cycle > 0.4) {
          // Healthy upright period
          targetNoseX = 0.5 + Math.sin(t * 0.7) * 0.012;
          targetNoseY = 0.34 + Math.cos(t * 0.5) * 0.008;
          targetShoulderAngle = Math.sin(t * 0.6) * 1.2;
          shoulderSpan = 0.44;
        } else if (cycle < -0.4) {
          // Slight slouch period
          targetNoseX = 0.5 + Math.sin(t * 0.4) * 0.015;
          targetNoseY = 0.41 + Math.sin(t * 0.5) * 0.01;
          targetShoulderAngle = 3.5;
          shoulderSpan = 0.42;
        } else {
          // Smooth transition
          targetNoseX = 0.5 + Math.sin(t * 0.5) * 0.01;
          targetNoseY = 0.36 + Math.cos(t * 0.4) * 0.01;
          targetShoulderAngle = Math.sin(t * 0.5) * 2.0;
          shoulderSpan = 0.45;
        }
        break;
    }

    const eyeOffsetX = 0.055;
    const eyeOffsetY = -0.02;
    const neckY = targetNoseY + 0.11;
    const shoulderY = neckY + 0.07;
    const halfWidth = shoulderSpan * 0.5;

    const shoulderRad = (targetShoulderAngle * Math.PI) / 180;
    const leftShoulderX = targetNoseX - halfWidth * Math.cos(shoulderRad);
    const leftShoulderY = shoulderY - halfWidth * Math.sin(shoulderRad);
    const rightShoulderX = targetNoseX + halfWidth * Math.cos(shoulderRad);
    const rightShoulderY = shoulderY + halfWidth * Math.sin(shoulderRad);

    const landmarks: PoseLandmarks = {
      nose: { x: targetNoseX, y: targetNoseY, confidence: 0.98 },
      leftEye: { x: targetNoseX - eyeOffsetX, y: targetNoseY + eyeOffsetY, confidence: 0.98 },
      rightEye: { x: targetNoseX + eyeOffsetX, y: targetNoseY + eyeOffsetY, confidence: 0.98 },
      leftEar: { x: targetNoseX - 0.11, y: targetNoseY - 0.01, confidence: 0.95 },
      rightEar: { x: targetNoseX + 0.11, y: targetNoseY - 0.01, confidence: 0.95 },
      neckCenter: { x: targetNoseX, y: neckY, confidence: 0.98 },
      leftShoulder: { x: leftShoulderX, y: leftShoulderY, confidence: 0.98 },
      rightShoulder: { x: rightShoulderX, y: rightShoulderY, confidence: 0.98 },
      midShoulder: { x: targetNoseX, y: (leftShoulderY + rightShoulderY) / 2, confidence: 0.98 },
      chestCenter: { x: targetNoseX, y: shoulderY + 0.17, confidence: 0.95 },
    };

    const metrics = this.evaluatePosture(landmarks);
    this.renderHUD(ctx, width, height, landmarks, metrics, true);

    if (this.onMetricsUpdate) {
      this.onMetricsUpdate(metrics);
    }
    if (this.onLandmarksUpdate) {
      this.onLandmarksUpdate(landmarks);
    }
  }

  private estimatePoseLandmarks(video: HTMLVideoElement, w: number, h: number): PoseLandmarks | null {
    const offscreen = document.createElement("canvas");
    offscreen.width = 64;
    offscreen.height = 48;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

    let detectedConfidence = 0.95;
    let faceCenterX = 0.5;
    let faceCenterY = 0.35;
    let shoulderSpan = 0.44;
    let headScale = 0.18;

    if (offCtx) {
      try {
        offCtx.drawImage(video, 0, 0, 64, 48);
        const imgData = offCtx.getImageData(0, 0, 64, 48);
        const data = imgData.data;

        let totalWeight = 0;
        let weightedX = 0;
        let weightedY = 0;

        for (let y = 4; y < 34; y++) {
          for (let x = 8; x < 56; x++) {
            const idx = (y * 64 + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const lum = 0.299 * r + 0.587 * g + 0.114 * b;
            const skinLikelihood = r > 60 && g > 40 && b > 20 && r > g && r - b > 15 ? 1.8 : 0.6;
            const weight = lum * skinLikelihood;

            if (weight > 30) {
              totalWeight += weight;
              weightedX += x * weight;
              weightedY += y * weight;
            }
          }
        }

        if (totalWeight > 800) {
          const rawX = weightedX / totalWeight / 64;
          const rawY = weightedY / totalWeight / 48;

          this.lastFacePos.x = this.lastFacePos.x * 0.82 + rawX * 0.18;
          this.lastFacePos.y = this.lastFacePos.y * 0.82 + rawY * 0.18;

          faceCenterX = this.lastFacePos.x;
          faceCenterY = Math.max(0.18, Math.min(0.55, this.lastFacePos.y));
          detectedConfidence = 0.96;
        } else {
          detectedConfidence = 0.25;
        }
      } catch (err) {
        detectedConfidence = 0.9;
      }
    }

    if (detectedConfidence < 0.35) {
      return null;
    }

    const eyeOffsetX = headScale * 0.32;
    const eyeOffsetY = -headScale * 0.12;
    const earOffsetX = headScale * 0.65;
    const earOffsetY = -headScale * 0.05;

    const neckY = faceCenterY + headScale * 0.68;
    const shoulderY = neckY + 0.08;
    const shoulderHalfWidth = shoulderSpan * 0.5;

    const landmarks: PoseLandmarks = {
      nose: { x: faceCenterX, y: faceCenterY, confidence: detectedConfidence },
      leftEye: { x: faceCenterX - eyeOffsetX, y: faceCenterY + eyeOffsetY, confidence: detectedConfidence },
      rightEye: { x: faceCenterX + eyeOffsetX, y: faceCenterY + eyeOffsetY, confidence: detectedConfidence },
      leftEar: { x: faceCenterX - earOffsetX, y: faceCenterY + earOffsetY, confidence: detectedConfidence * 0.9 },
      rightEar: { x: faceCenterX + earOffsetX, y: faceCenterY + earOffsetY, confidence: detectedConfidence * 0.9 },
      neckCenter: { x: faceCenterX, y: neckY, confidence: detectedConfidence },
      leftShoulder: { x: faceCenterX - shoulderHalfWidth, y: shoulderY, confidence: detectedConfidence * 0.92 },
      rightShoulder: { x: faceCenterX + shoulderHalfWidth, y: shoulderY, confidence: detectedConfidence * 0.92 },
      midShoulder: { x: faceCenterX, y: shoulderY, confidence: detectedConfidence * 0.95 },
      chestCenter: { x: faceCenterX, y: shoulderY + 0.18, confidence: detectedConfidence * 0.9 },
    };

    return landmarks;
  }

  private evaluatePosture(landmarks: PoseLandmarks | null): PostureMetrics {
    const now = Date.now();

    if (!landmarks || !landmarks.nose || !landmarks.leftShoulder || !landmarks.rightShoulder) {
      return {
        score: 0,
        status: "out_of_frame",
        statusLabel: "User Outside Frame",
        statusColor: "text-rose-400",
        confidence: 0,
        shoulderAngleDeg: 0,
        neckForwardAngle: 0,
        headTiltAngleDeg: 0,
        distanceRatio: 0,
        lateralOffset: 0,
        spineVerticality: 0,
        correctionInstruction: "Please position your head and upper body inside the camera frame.",
        isCalibrated: !!this.calibration,
        timestamp: now,
      };
    }

    const nose = landmarks.nose;
    const ls = landmarks.leftShoulder;
    const rs = landmarks.rightShoulder;
    const le = landmarks.leftEye;
    const re = landmarks.rightEye;

    const shoulderDx = rs.x - ls.x;
    const shoulderDy = rs.y - ls.y;
    const rawShoulderAngle = Math.atan2(shoulderDy, shoulderDx) * (180 / Math.PI);
    this.smoothedShoulderAngle = this.smoothedShoulderAngle * 0.8 + rawShoulderAngle * 0.2;

    let rawHeadTilt = 0;
    if (le && re) {
      const eyeDx = re.x - le.x;
      const eyeDy = re.y - le.y;
      rawHeadTilt = Math.atan2(eyeDy, eyeDx) * (180 / Math.PI);
    }
    this.smoothedHeadTilt = this.smoothedHeadTilt * 0.8 + rawHeadTilt * 0.2;

    const rawLateral = (nose.x - 0.5) * 2;
    this.smoothedLateralOffset = this.smoothedLateralOffset * 0.8 + rawLateral * 0.2;

    const currentShoulderWidth = Math.abs(rs.x - ls.x);
    let baselineWidth = 0.44;
    let baselineNoseY = 0.35;

    if (this.calibration) {
      baselineWidth = this.calibration.baselineShoulderWidth || 0.44;
      baselineNoseY = this.calibration.baselineNoseY || 0.35;
    }

    const rawDistanceRatio = currentShoulderWidth / (baselineWidth || 0.44);
    this.smoothedDistanceRatio = this.smoothedDistanceRatio * 0.85 + rawDistanceRatio * 0.15;

    const rawNeckDrop = (nose.y - baselineNoseY) * 100;
    this.smoothedNeckOffset = this.smoothedNeckOffset * 0.8 + rawNeckDrop * 0.2;

    const sensMulti = this.sensitivity === "high" ? 1.3 : this.sensitivity === "low" ? 0.75 : 1.0;

    let penalty = 0;
    let status: PostureStatusType = "excellent";
    let statusLabel = "Excellent Posture";
    let statusColor = "text-emerald-400";
    let instruction = "Great alignment! Keep breathing naturally and relax your shoulders.";

    const absShoulderAngle = Math.abs(this.smoothedShoulderAngle);
    if (absShoulderAngle > 4.5 * sensMulti) {
      penalty += (absShoulderAngle - 4) * 4;
      if (absShoulderAngle > 7.5 * sensMulti) {
        status = "shoulder_imbalance";
        statusLabel = "Shoulder Imbalance";
        statusColor = "text-amber-400";
        instruction = "Level your shoulders and avoid leaning on one side.";
      }
    }

    const absHeadTilt = Math.abs(this.smoothedHeadTilt);
    if (absHeadTilt > 5.5 * sensMulti) {
      penalty += (absHeadTilt - 5) * 3;
      if (absHeadTilt > 9 * sensMulti && status === "excellent") {
        status = "lateral_tilt";
        statusLabel = "Head Tilt Detected";
        statusColor = "text-amber-400";
        instruction = "Keep your head centered and eyes parallel to the screen.";
      }
    }

    const absLateral = Math.abs(this.smoothedLateralOffset);
    if (absLateral > 0.35 * sensMulti) {
      penalty += (absLateral - 0.3) * 35;
      if (absLateral > 0.5 * sensMulti && status === "excellent") {
        status = "lateral_tilt";
        statusLabel = "Body Leaning Detected";
        statusColor = "text-amber-400";
        instruction = "Center your torso evenly in the chair.";
      }
    }

    if (this.smoothedNeckOffset > 5.0 * sensMulti) {
      const slouchFactor = this.smoothedNeckOffset - 5;
      penalty += slouchFactor * 4.5;
      if (this.smoothedNeckOffset > 10.0 * sensMulti) {
        status = "slouch_detected";
        statusLabel = "Slouch Detected";
        statusColor = "text-rose-400";
        instruction = "Sit tall and lengthen your spine upward.";
      }
    }

    if (this.smoothedDistanceRatio > 1.35 * sensMulti) {
      penalty += (this.smoothedDistanceRatio - 1.35) * 60;
      status = "too_close";
      statusLabel = "Too Close to Screen";
      statusColor = "text-amber-400";
      instruction = "Move slightly backward. Keep screen roughly arm's length away.";
    } else if (this.smoothedDistanceRatio < 0.68 * (2 - sensMulti)) {
      penalty += (0.68 - this.smoothedDistanceRatio) * 50;
      status = "leaning_backward";
      statusLabel = "Leaning Too Far Back";
      statusColor = "text-amber-400";
      instruction = "Bring your upper torso forward into upright engagement.";
    }

    if (this.smoothedDistanceRatio > 1.18 * sensMulti && this.smoothedNeckOffset > 4) {
      status = "forward_head";
      statusLabel = "Forward Head Posture";
      statusColor = "text-rose-400";
      instruction = "Gently tuck your chin and bring your ears in line with your shoulders.";
    }

    const rawScore = Math.max(25, Math.min(100, 100 - penalty));
    this.smoothedScore = this.smoothedScore * 0.85 + rawScore * 0.15;
    const finalScore = Math.round(this.smoothedScore);

    if (finalScore >= 92) {
      status = "excellent";
      statusLabel = "Excellent Posture";
      statusColor = "text-emerald-400";
      instruction = "Optimal posture maintained! Keep up the great work.";
    } else if (finalScore >= 78) {
      if (status === "excellent") {
        status = "good";
        statusLabel = "Good Posture";
        statusColor = "text-cyan-400";
        instruction = "Good posture. Maintain a relaxed upper back and neck.";
      }
    } else if (finalScore >= 60) {
      if (status === "excellent") {
        status = "needs_attention";
        statusLabel = "Adjust Your Posture";
        statusColor = "text-amber-400";
        instruction = "Check your spine alignment and lift your chest slightly.";
      }
    } else {
      if (status === "excellent") {
        status = "slouch_detected";
        statusLabel = "Correct Your Posture";
        statusColor = "text-rose-400";
        instruction = "Sit back against your chair support and straighten your shoulders.";
      }
    }

    const spineVert = Math.max(
      40,
      Math.min(
        100,
        Math.round(
          100 -
            absShoulderAngle * 2.5 -
            absHeadTilt * 2 -
            Math.max(0, this.smoothedNeckOffset) * 2
        )
      )
    );

    return {
      score: finalScore,
      status,
      statusLabel,
      statusColor,
      confidence: Math.round(landmarks.nose.confidence * 100),
      shoulderAngleDeg: Number(this.smoothedShoulderAngle.toFixed(1)),
      neckForwardAngle: Number(this.smoothedNeckOffset.toFixed(1)),
      headTiltAngleDeg: Number(this.smoothedHeadTilt.toFixed(1)),
      distanceRatio: Number(this.smoothedDistanceRatio.toFixed(2)),
      lateralOffset: Number(this.smoothedLateralOffset.toFixed(2)),
      spineVerticality: spineVert,
      correctionInstruction: instruction,
      isCalibrated: !!this.calibration,
      timestamp: now,
    };
  }

  private renderHUD(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    landmarks: PoseLandmarks | null,
    metrics: PostureMetrics,
    isSimulated: boolean
  ) {
    ctx.clearRect(0, 0, w, h);

    // If in simulation mode, draw a virtual avatar silhouette background
    if (isSimulated) {
      ctx.save();
      // Soft ambient background
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, w * 0.45);
      grad.addColorStop(0, "rgba(30, 41, 59, 0.6)");
      grad.addColorStop(1, "rgba(11, 15, 26, 0.95)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Draw subtle grid lines
      ctx.strokeStyle = "rgba(51, 65, 85, 0.25)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw virtual avatar silhouette
      if (landmarks && landmarks.nose) {
        const nx = landmarks.nose.x * w;
        const ny = landmarks.nose.y * h;

        ctx.fillStyle = "rgba(16, 185, 129, 0.08)";
        ctx.beginPath();
        ctx.arc(nx, ny - 10, 48, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(nx, ny + 110, 95, 65, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (!landmarks) {
      ctx.save();
      ctx.strokeStyle = "rgba(244, 63, 94, 0.4)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.strokeRect(w * 0.25, h * 0.15, w * 0.5, h * 0.7);
      ctx.restore();
      return;
    }

    let primaryRgb = "16, 185, 129";
    if (metrics.status === "excellent") primaryRgb = "16, 185, 129";
    else if (
      metrics.status === "needs_attention" ||
      metrics.status === "shoulder_imbalance" ||
      metrics.status === "too_close"
    )
      primaryRgb = "245, 158, 11";
    else if (
      metrics.status === "slouch_detected" ||
      metrics.status === "forward_head" ||
      metrics.status === "out_of_frame"
    )
      primaryRgb = "244, 63, 94";

    const nose = landmarks.nose!;
    const ls = landmarks.leftShoulder!;
    const rs = landmarks.rightShoulder!;
    const le = landmarks.leftEye;
    const re = landmarks.rightEye;
    const neck = landmarks.neckCenter || { x: nose.x, y: nose.y + 0.12 };
    const chest = landmarks.chestCenter || { x: (ls.x + rs.x) / 2, y: (ls.y + rs.y) / 2 + 0.12 };

    ctx.save();

    // Spine and alignment axis
    ctx.beginPath();
    ctx.strokeStyle = `rgba(${primaryRgb}, 0.8)`;
    ctx.lineWidth = 3;
    ctx.moveTo(nose.x * w, nose.y * h);
    ctx.lineTo(neck.x * w, neck.y * h);
    ctx.lineTo(chest.x * w, chest.y * h);
    ctx.stroke();

    // Shoulder bridge
    ctx.beginPath();
    ctx.strokeStyle = `rgba(${primaryRgb}, 0.9)`;
    ctx.lineWidth = 4;
    ctx.moveTo(ls.x * w, ls.y * h);
    ctx.lineTo(rs.x * w, rs.y * h);
    ctx.stroke();

    // Eye horizontal level
    if (le && re) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(${primaryRgb}, 0.6)`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.moveTo((le.x - 0.04) * w, le.y * h);
      ctx.lineTo((re.x + 0.04) * w, re.y * h);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const joints = [
      { pt: nose, r: 5, label: "HEAD" },
      { pt: ls, r: 7, label: "L.SHOULDER" },
      { pt: rs, r: 7, label: "R.SHOULDER" },
      { pt: neck, r: 4, label: "" },
      { pt: chest, r: 5, label: "SPINE" },
    ];

    joints.forEach(({ pt, r }) => {
      ctx.beginPath();
      ctx.fillStyle = `rgb(${primaryRgb})`;
      ctx.arc(pt.x * w, pt.y * h, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 1.5;
      ctx.arc(pt.x * w, pt.y * h, r + 2, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Head bounding target
    const headW = w * 0.22;
    const headH = h * 0.28;
    const headX = nose.x * w - headW / 2;
    const headY = (nose.y - 0.04) * h - headH / 2;

    ctx.strokeStyle = `rgba(${primaryRgb}, 0.4)`;
    ctx.lineWidth = 1.5;
    this.drawCornerBrackets(ctx, headX, headY, headW, headH, 12);

    // Simulation Badge
    if (isSimulated) {
      ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
      ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(16, h - 40, 210, 24, [6]);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#10b981";
      ctx.font = "bold 10px monospace";
      ctx.fillText("● VIRTUAL AI SENTRY ACTIVE", 24, h - 24);
    }

    ctx.restore();
  }

  private drawCornerBrackets(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    len: number
  ) {
    ctx.beginPath();
    ctx.moveTo(x, y + len);
    ctx.lineTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w - len, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + len);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y + h - len);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x + len, y + h);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w - len, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y + h - len);
    ctx.stroke();
  }
}

export const poseEngine = new PoseDetectionEngine();
