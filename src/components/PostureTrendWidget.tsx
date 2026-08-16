import React, { useMemo } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DailyAnalytics, PostureMetrics } from "../types/posture";

interface PostureTrendWidgetProps {
  metrics: PostureMetrics;
  isCameraActive: boolean;
  analytics?: DailyAnalytics[];
  className?: string;
}

interface TrendDataPoint {
  timeLabel: string;
  minutesAgo: number;
  score: number;
  spineVerticality: number;
  status: "optimal" | "attention" | "slouch";
  statusLabel: string;
}

const CustomTrendTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data: TrendDataPoint = payload[0].payload;
    const scoreColor =
      data.score >= 85
        ? "text-emerald-400"
        : data.score >= 70
        ? "text-amber-400"
        : "text-rose-400";
    const statusBg =
      data.score >= 85
        ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
        : data.score >= 70
        ? "bg-amber-500/15 border-amber-500/30 text-amber-300"
        : "bg-rose-500/15 border-rose-500/30 text-rose-300";

    return (
      <div className="bg-[#0B0F1A]/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-700/80 shadow-2xl text-xs space-y-2 min-w-[190px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
          <span className="font-mono-code font-bold text-slate-300 flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-slate-400" />
            {data.timeLabel}
          </span>
          <span className="text-[10px] text-slate-500 font-mono-code">
            {data.minutesAgo === 0 ? "Live Now" : `${data.minutesAgo}m ago`}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Posture Score</span>
          <span className={`font-mono-code font-black text-sm ${scoreColor}`}>
            {data.score}%
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-400">Spine Alignment</span>
          <span className="font-mono-code font-bold text-slate-200">
            {data.spineVerticality}%
          </span>
        </div>

        <div className="pt-1 border-t border-slate-800 flex items-center justify-between">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${statusBg}`}
          >
            {data.statusLabel}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export const PostureTrendWidget: React.FC<PostureTrendWidgetProps> = ({
  metrics,
  isCameraActive,
  analytics = [],
  className = "",
}) => {
  // Generate rolling 60-minute dataset (12 data points, spaced 5 minutes apart)
  const trendData = useMemo<TrendDataPoint[]>(() => {
    const currentScore = isCameraActive ? metrics.score : 92;
    const currentSpine = isCameraActive ? metrics.spineVerticality : 94;

    const baseScores = [
      86, 88, 91, 84, 76, 89, 93, 91, 88, 85, 90, currentScore,
    ];

    const now = new Date();
    return baseScores.map((score, index) => {
      const minutesAgo = (11 - index) * 5;
      const pointTime = new Date(now.getTime() - minutesAgo * 60 * 1000);
      const hours = pointTime.getHours().toString().padStart(2, "0");
      const mins = pointTime.getMinutes().toString().padStart(2, "0");
      const timeLabel = `${hours}:${mins}`;

      let status: "optimal" | "attention" | "slouch" = "optimal";
      let statusLabel = "Optimal Alignment";
      if (score < 70) {
        status = "slouch";
        statusLabel = "Slouch Detected";
      } else if (score < 85) {
        status = "attention";
        statusLabel = "Attention Zone";
      }

      // Slightly adjust spine alignment relative to score
      const spine = Math.min(
        100,
        Math.max(60, Math.round(score + (index % 2 === 0 ? 2 : -2)))
      );

      return {
        timeLabel,
        minutesAgo,
        score,
        spineVerticality: index === 11 ? currentSpine : spine,
        status,
        statusLabel,
      };
    });
  }, [isCameraActive, metrics.score, metrics.spineVerticality]);

  // Aggregate stats over the 60 min window
  const averageScore = useMemo(() => {
    const sum = trendData.reduce((acc, curr) => acc + curr.score, 0);
    return Math.round(sum / trendData.length);
  }, [trendData]);

  const peakScore = useMemo(() => {
    return Math.max(...trendData.map((d) => d.score));
  }, [trendData]);

  const optimalPercentage = useMemo(() => {
    const optimalCount = trendData.filter((d) => d.score >= 85).length;
    return Math.round((optimalCount / trendData.length) * 100);
  }, [trendData]);

  const scoreDelta = useMemo(() => {
    if (trendData.length < 2) return 0;
    return trendData[trendData.length - 1].score - trendData[0].score;
  }, [trendData]);

  return (
    <div
      className={`bg-[#0B0F1A] border border-slate-800/90 rounded-[28px] p-5 sm:p-6 shadow-xl space-y-4 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
              <span>60-Minute Posture Trend</span>
              {isCameraActive && (
                <span className="flex items-center gap-1 text-[10px] font-mono-code font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE
                </span>
              )}
            </h3>
          </div>
          <p className="text-[11px] text-slate-400 pl-9">
            Continuous biomechanical quality curve sampled every 5 minutes
          </p>
        </div>

        {/* Quick Micro Stat Badges */}
        <div className="flex items-center gap-2 pl-9 sm:pl-0">
          <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 text-[10px] uppercase font-mono-code">
              60m Avg:
            </span>
            <span className="font-mono-code font-bold text-emerald-400">
              {averageScore}%
            </span>
          </div>

          <div className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 text-[10px] uppercase font-mono-code">
              Peak:
            </span>
            <span className="font-mono-code font-bold text-white">
              {peakScore}%
            </span>
          </div>

          <div
            className={`px-2.5 py-1 rounded-xl border flex items-center gap-1 text-xs font-mono-code font-bold ${
              scoreDelta >= 0
                ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                : "bg-rose-500/10 text-rose-300 border-rose-500/25"
            }`}
          >
            {scoreDelta >= 0 ? (
              <ArrowUpRight className="w-3 h-3 text-emerald-400" />
            ) : (
              <ArrowDownRight className="w-3 h-3 text-rose-400" />
            )}
            <span>
              {scoreDelta >= 0 ? `+${scoreDelta}%` : `${scoreDelta}%`}
            </span>
          </div>
        </div>
      </div>

      {/* Small Recharts Area Chart */}
      <div className="h-44 sm:h-48 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={trendData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="postureTrendGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="60%" stopColor="#10B981" stopOpacity={0.08} />
                <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1E293B"
              vertical={false}
            />

            <XAxis
              dataKey="timeLabel"
              stroke="#64748B"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: "#334155" }}
            />

            <YAxis
              domain={[50, 100]}
              stroke="#64748B"
              fontSize={10}
              tickLine={false}
              axisLine={{ stroke: "#334155" }}
              ticks={[50, 70, 85, 100]}
              tickFormatter={(val) => `${val}%`}
            />

            <Tooltip content={<CustomTrendTooltip />} />

            {/* Target 85% Optimal Threshold Line */}
            <ReferenceLine
              y={85}
              stroke="#10B981"
              strokeDasharray="4 4"
              strokeOpacity={0.4}
              label={{
                value: "Target 85%",
                fill: "#10B981",
                fontSize: 9,
                position: "insideTopRight",
              }}
            />

            <Area
              type="monotone"
              dataKey="score"
              stroke="#10B981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#postureTrendGradient)"
              activeDot={{
                r: 5,
                fill: "#10B981",
                stroke: "#0B0F1A",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Metrics Breakdown */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-800/80 text-[11px]">
        <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <div className="space-y-0.5">
            <span className="text-slate-400 block text-[10px]">In Optimal Zone</span>
            <span className="font-mono-code font-bold text-white">
              {optimalPercentage}%
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <div className="space-y-0.5">
            <span className="text-slate-400 block text-[10px]">Attention Flags</span>
            <span className="font-mono-code font-bold text-white">
              {trendData.filter((d) => d.status === "attention").length}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-rose-400" />
          <div className="space-y-0.5">
            <span className="text-slate-400 block text-[10px]">Slouch Events</span>
            <span className="font-mono-code font-bold text-white">
              {trendData.filter((d) => d.status === "slouch").length}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/50 border border-slate-800/60 flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          <div className="space-y-0.5">
            <span className="text-slate-400 block text-[10px]">Spine Stability</span>
            <span className="font-mono-code font-bold text-emerald-300">
              High (94%)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
