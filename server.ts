import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy init GenAI
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key-for-init",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Posture Coach Multi-Turn Chat
app.post("/api/coach/chat", async (req, res) => {
  try {
    const { messages, sessionContext } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        reply:
          "Posture Guardian AI Coach is operating in local mode. Keep your shoulders level, chin slightly tucked, and screen at eye level! (Connect Gemini API Key in Settings for full conversational AI coaching).",
      });
    }

    const ai = getGenAI();
    const systemInstruction = `You are "Posture Coach AI", an ergonomic specialist and posture mindfulness companion in the Posture Guardian AI platform.
Your mission: Help knowledge workers, developers, students, and desk workers maintain healthy sitting alignment, prevent neck/back fatigue, optimize workspace ergonomics, and take restorative micro-breaks.
Tone: Encouraging, concise, scientific, calm, and actionable.

Session Context (if any):
- Activity: ${sessionContext?.activity || "General desk work"}
- Current Posture Score: ${sessionContext?.postureScore ? sessionContext.postureScore + "%" : "Not started"}
- Session Duration: ${sessionContext?.durationMinutes ? sessionContext.durationMinutes + " minutes" : "0m"}
- Slouch / Alert Count: ${sessionContext?.alertCount ?? 0}
- Common Issues Detected: ${sessionContext?.issues?.join(", ") || "None"}

CRITICAL SAFETY & MEDICAL DISCLAIMER RULE:
Always maintain the principle that you provide general ergonomics, posture mindfulness, and desk productivity advice. You do NOT diagnose medical conditions or prescribe physical therapy for spinal pathologies. If severe pain is mentioned, kindly advise consulting a healthcare professional.

Keep responses structured, concise, and easy to skim with clear bullet points.`;

    const chatHistory = (messages || []).map((m: { role: string; content: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const lastUserMessage = chatHistory[chatHistory.length - 1]?.parts[0]?.text || "Give me quick posture tips.";
    const historyBeforeLast = chatHistory.slice(0, -1);

    const chat = ai.chats.create({
      model: "gemini-3.7-flash",
      history: historyBeforeLast,
      config: {
        systemInstruction,
      },
    });

    const response = await chat.sendMessage({
      message: lastUserMessage,
    });

    res.json({ reply: response.text || "Keep sitting tall and align your screen with eye level." });
  } catch (error: any) {
    console.error("Coach chat error:", error);
    res.status(500).json({
      error: "Failed to generate coaching response",
      details: error?.message || String(error),
      fallbackReply: "Remember to relax your shoulders, keep your feet flat on the floor, and align your ears over your shoulders.",
    });
  }
});

// AI Session Analysis & Ergonomic Summary
app.post("/api/coach/analyze-session", async (req, res) => {
  try {
    const { sessionData } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        summary: `Great work completing ${sessionData?.durationMinutes || 25} minutes of ${sessionData?.activity || "desk work"}. Your average posture score was ${sessionData?.score || 88}%.`,
        strengths: ["Consistent presence in camera frame", "Active posture awareness during focus intervals"],
        areasToImprove: ["Forward neck inclination during intense typing", "Right shoulder elevation"],
        recommendedStretches: ["Chin tucks (5 reps)", "Doorway pectoral stretch (30s)", "Seated spinal twist"],
        workspaceTip: "Elevate your monitor by 2-3 inches so the top third is at natural eye height.",
      });
    }

    const ai = getGenAI();
    const prompt = `Analyze this sitting posture session data and provide an ergonomic breakdown:
Activity: ${sessionData?.activity || "Coding / Work"}
Duration: ${sessionData?.durationMinutes || 30} minutes
Average Posture Score: ${sessionData?.score || 85}%
Alerts Triggered: ${sessionData?.alertCount || 2}
Detected Posture Issues: ${JSON.stringify(sessionData?.issueBreakdown || { forwardHead: 3, slouch: 2, shoulderTilt: 1 })}
Good Posture Percentage: ${sessionData?.goodPosturePercent || 82}%

Respond in valid JSON with fields:
- summary: string (2 concise sentences)
- strengths: array of strings (2 bullet points)
- areasToImprove: array of strings (2-3 bullet points)
- recommendedStretches: array of strings (3 specific desk stretches with repetitions or durations)
- workspaceTip: string (1 practical physical workspace improvement tip)
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    let parsed = {};
    try {
      parsed = JSON.parse(response.text || "{}");
    } catch {
      parsed = { summary: response.text };
    }
    res.json(parsed);
  } catch (error: any) {
    console.error("Analyze session error:", error);
    res.json({
      summary: "Session completed with positive alignment tracking.",
      strengths: ["Maintained baseline frame alignment"],
      areasToImprove: ["Reduce forward head reach over time"],
      recommendedStretches: ["Upper trap stretch", "Shoulder rolls"],
      workspaceTip: "Ensure feet rest flat on floor or footrest.",
    });
  }
});

// Ergonomics Workspace Audit
app.post("/api/coach/ergonomics-audit", async (req, res) => {
  try {
    const { setupDetails } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        auditScore: 85,
        rating: "Good Ergonomic Foundation",
        recommendations: [
          { item: "Monitor Height", tip: "Align top of screen with eye level to minimize cervical strain." },
          { item: "Elbow Angle", tip: "Keep arms at 90–100 degrees with relaxed shoulders resting naturally." },
          { item: "Chair Lumbar Support", tip: "Maintain natural lumbar curve with lower-back support cushion or chair adjustment." },
          { item: "Distance", tip: "Keep screen roughly one arm's length (50–70cm) away from eyes." },
        ],
      });
    }

    const ai = getGenAI();
    const prompt = `Perform an ergonomic audit based on user workspace parameters:
Device type: ${setupDetails?.deviceType || "Laptop"}
Current desk type: ${setupDetails?.deskType || "Standard sitting desk"}
External monitor: ${setupDetails?.hasExternalMonitor ? "Yes" : "No"}
Chair type: ${setupDetails?.chairType || "Office chair with lumbar support"}
Reported discomfort: ${setupDetails?.discomfortAreas?.join(", ") || "Slight neck stiffness"}
Daily hours: ${setupDetails?.dailyHours || 8}

Provide JSON output with:
- auditScore: number (0-100)
- rating: string ("Needs Adjustment" | "Moderate" | "Good" | "Optimal Ergonomics")
- keyRisks: array of strings
- recommendations: array of objects with { item: string, tip: string, priority: "High" | "Medium" | "Low" }
- quickChecklist: array of strings
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Ergonomics audit error:", error);
    res.status(500).json({ error: "Failed to generate ergonomic audit" });
  }
});

// Optional TTS audio generation for voice coaching
app.post("/api/coach/tts", async (req, res) => {
  try {
    const { text, voice } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({ error: "GEMINI_API_KEY is required for server TTS" });
    }

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: text || "Sit back, relax your shoulders, and breathe." }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice || "Kore" },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audio: base64Audio });
    } else {
      res.status(500).json({ error: "No audio generated" });
    }
  } catch (error: any) {
    console.error("TTS error:", error);
    res.status(500).json({ error: error?.message || "TTS generation failed" });
  }
});

// Start Server with Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Posture Guardian AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
