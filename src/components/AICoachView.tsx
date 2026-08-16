import React, { useEffect, useRef, useState } from "react";
import {
  Bot,
  Send,
  User,
  Volume2,
} from "lucide-react";
import { PostureMetrics, UserProfile } from "../types/posture";

interface Message {
  id: string;
  sender: "user" | "coach";
  text: string;
  timestamp: number;
}

interface AICoachViewProps {
  metrics: PostureMetrics;
  user: UserProfile;
}

export const AICoachView: React.FC<AICoachViewProps> = ({ metrics, user }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "coach",
      text: `Hello ${user.name.split(" ")[0]}! I'm your AI Posture & Ergonomics Coach. I analyze your live biometric landmarks, suggest targeted micro-break stretches, and help optimize your workstation. What ergonomic advice can I provide?`,
      timestamp: Date.now(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const quickPrompts = [
    "Analyze my current sitting alignment",
    "3 quick 30-second desk stretches for tight neck",
    "How high should my laptop screen be positioned?",
    "How can I prevent lower back slouching while coding?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          context: {
            currentScore: metrics.score,
            statusLabel: metrics.statusLabel,
            neckAngle: metrics.neckForwardAngle,
            shoulderDelta: metrics.shoulderAngleDeg,
            distanceRatio: metrics.distanceRatio,
            userName: user.name,
            streakDays: user.streakDays,
          },
        }),
      });

      const data = await response.json();
      const reply = data.reply || "Keep sitting tall and remember to take micro-breaks every 45 minutes!";

      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: "coach",
          text: reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (err) {
      console.error("Coach API Error:", err);
      // Fallback friendly reply
      setMessages((prev) => [
        ...prev,
        {
          id: `c-${Date.now()}`,
          sender: "coach",
          text: `Based on your live metrics (Score: ${metrics.score}%), make sure to keep your ears aligned directly above your clavicles and relax your shoulder blades down and back. Take a deep breath!`,
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayVoice = async (text: string) => {
    try {
      setIsPlayingAudio(true);
      const res = await fetch("/api/tts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text.slice(0, 250) }),
      });

      const data = await res.json();
      if (data.audioContent) {
        const audio = new Audio(`data:audio/mp3;base64,${data.audioContent}`);
        audio.onended = () => setIsPlayingAudio(false);
        audio.onerror = () => setIsPlayingAudio(false);
        await audio.play();
      } else {
        setIsPlayingAudio(false);
      }
    } catch (err) {
      console.warn("TTS playback:", err);
      setIsPlayingAudio(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/60">
        <div>
          <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono-code font-bold uppercase">
            <Bot className="w-3.5 h-3.5" />
            <span>Gemini Ergonomics AI</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            AI Posture & Wellness Coach
          </h2>
        </div>

        {/* Live Context Indicator */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Context: <strong className="text-emerald-400 font-mono-code">{metrics.score}% Alignment</strong></span>
        </div>
      </div>

      {/* Chat Container */}
      <div className="bg-[#0B0F1A] rounded-[32px] border border-slate-800 flex flex-col h-[560px] overflow-hidden shadow-2xl">
        {/* Messages Feed */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 shadow-md ${
                    isUser
                      ? "bg-gradient-to-tr from-emerald-500 to-sky-400 text-slate-950 font-extrabold"
                      : "bg-slate-800 border border-emerald-500/30 text-emerald-400"
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? "bg-emerald-500 text-slate-950 font-semibold rounded-tr-none shadow-md shadow-emerald-500/10"
                      : "bg-slate-900/90 border border-slate-800 text-slate-200 rounded-tl-none"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {!isUser && (
                    <div className="pt-1.5 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
                      <button
                        onClick={() => handlePlayVoice(msg.text)}
                        disabled={isPlayingAudio}
                        className="hover:text-emerald-300 flex items-center gap-1.5 transition-colors font-medium"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Listen to Voice Advice</span>
                      </button>
                      <span className="font-mono-code text-[10px] text-slate-500">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-800 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-4 text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Coach is analyzing ergonomics...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider shrink-0 font-mono-code">Try:</span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs shrink-0 transition-all font-medium"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything about neck stretches, monitor height, spine health..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
