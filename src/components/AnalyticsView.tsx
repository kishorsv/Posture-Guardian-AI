import React, { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Layers,
  LineChart as LineChartIcon,
  PieChart,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Zap,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import { DailyAnalytics, PostureMetrics } from "../types/posture";

interface AnalyticsViewProps {
  analytics: DailyAnalytics[];
  metrics: PostureMetrics;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

const CustomChartTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#0B0F1A]/95 backdrop-blur-md rounded-2xl p-4 border border-slate-700 shadow-2xl text-xs space-y-2.5 min-w-[220px]">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="font-heading font-bold text-white text-sm">{data.displayDate}</span>
          <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
            {data.score}% Score
          </span>
        </div>

        {/* Highlight badge for Personal Best */}
        {data.isPersonalBest && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-medium text-[11px]">
            <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>
              {data.isAllTimeBest
                ? "All-Time Personal Best (Peak)!"
                : "New Personal Best Milestone!"}
            </span>
          </div>
        )}

        <div className="space-y-1.5 pt-0.5 text-[11px]">
          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Posture Score
            </span>
            <strong className="font-mono-code text-white">{data.score}%</strong>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              Good Posture Rate
            </span>
            <strong className="font-mono-code text-white">{data.goodPosture}%</strong>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-slate-400" />
              Monitored Duration
            </span>
            <strong className="font-mono-code text-white">{data.minutes} mins</strong>
          </div>

          <div className="flex items-center justify-between text-slate-300">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Zap className="w-3 h-3 text-amber-400" />
              Alert Corrections
            </span>
            <strong className="font-mono-code text-white">{data.corrections}</strong>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Custom SVG Annotation Dot for Personal Best highlights
interface CustomizedDotProps {
  cx?: number;
  cy?: number;
  payload?: any;
  showAnnotations?: boolean;
}

const CustomizedPBAnnotationDot: React.FC<CustomizedDotProps> = ({
  cx,
  cy,
  payload,
  showAnnotations = true,
}) => {
  if (typeof cx !== "number" || typeof cy !== "number" || !payload) return null;

  const isPB = payload.isPersonalBest;
  const isAllTime = payload.isAllTimeBest;

  if (!isPB) {
    return (
      <circle
        cx={cx}
        cy={cy}
        r={4}
        fill="#10B981"
        stroke="#0B0F1A"
        strokeWidth={2}
      />
    );
  }

  return (
    <g className="transition-all duration-300">
      {/* Outer subtle glow ring */}
      <circle
        cx={cx}
        cy={cy}
        r={8}
        fill={isAllTime ? "rgba(245, 158, 11, 0.2)" : "rgba(16, 185, 129, 0.25)"}
        stroke={isAllTime ? "#F59E0B" : "#10B981"}
        strokeWidth={1.2}
      />
      {/* Core Dot */}
      <circle
        cx={cx}
        cy={cy}
        r={4.5}
        fill={isAllTime ? "#F59E0B" : "#34D399"}
        stroke="#05070A"
        strokeWidth={2}
      />
      <circle cx={cx} cy={cy} r={1.5} fill="#FFFFFF" />

      {/* Floating Annotation Callout Pill Badge */}
      {showAnnotations && (
        <g>
          {/* Vertical Leader Connector Line */}
          <line
            x1={cx}
            y1={cy - 6}
            x2={cx}
            y2={cy - 16}
            stroke={isAllTime ? "#F59E0B" : "#10B981"}
            strokeWidth={1.5}
            strokeDasharray="2 2"
          />

          {/* Annotation Callout Pill */}
          <g transform={`translate(${cx}, ${cy - 16})`}>
            <rect
              x={isAllTime ? -42 : -36}
              y={-20}
              width={isAllTime ? 84 : 72}
              height={20}
              rx={10}
              fill="#05070A"
              stroke={isAllTime ? "#F59E0B" : "#10B981"}
              strokeWidth={1.5}
              filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.7))"
            />
            <text
              x={0}
              y={-6}
              textAnchor="middle"
              fill={isAllTime ? "#FBBF24" : "#34D399"}
              fontSize={9}
              fontWeight="700"
              fontFamily="monospace"
              letterSpacing="0.03em"
            >
              {isAllTime ? `★ PB: ${payload.score}%` : `▲ PB: ${payload.score}%`}
            </text>
          </g>
        </g>
      )}
    </g>
  );
};

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ analytics, metrics }) => {
  const [timeRange, setTimeRange] = useState<"7days" | "30days" | "all">("7days");
  const [chartMode, setChartMode] = useState<"line" | "area">("line");
  const [showPBAnnotations, setShowPBAnnotations] = useState<boolean>(true);

  const todayData = analytics[analytics.length - 1] || {
    averageScore: 94,
    monitoringMinutes: 140,
    goodPosturePercent: 92,
    correctionsCount: 5,
    longestGoodStreakMin: 52,
    alertResponseTimeSec: 3.2,
  };

  const weeklyAvg = Math.round(
    analytics.reduce((acc, curr) => acc + curr.averageScore, 0) / analytics.length
  );
  const totalMins = analytics.reduce((acc, curr) => acc + curr.monitoringMinutes, 0);
  const totalHours = (totalMins / 60).toFixed(1);

  // Compute Personal Bests across the chronologically ordered dataset
  const allTimeMaxScore = Math.max(...analytics.map((d) => d.averageScore));
  let runningMax = -Infinity;

  // Transform daily analytics data for Recharts line chart with PB flags
  const chartData = analytics.map((day, index) => {
    const [year, month, d] = day.date.split("-");
    const dateFormatted = `${month}/${d}`;
    const displayDate = day.dayLabel ? `${day.dayLabel}, ${dateFormatted}` : dateFormatted;

    // A day is marked as a new Personal Best if its score strictly beats all previous days
    const isPersonalBest = index > 0 && day.averageScore > runningMax;
    const isAllTimeBest = day.averageScore === allTimeMaxScore;

    if (day.averageScore > runningMax) {
      runningMax = day.averageScore;
    }

    return {
      date: day.date,
      displayDate,
      shortLabel: day.dayLabel || dateFormatted,
      score: day.averageScore,
      goodPosture: day.goodPosturePercent,
      minutes: day.monitoringMinutes,
      corrections: day.correctionsCount,
      streak: day.longestGoodStreakMin,
      isPersonalBest,
      isAllTimeBest,
    };
  });

  const pbCount = chartData.filter((d) => d.isPersonalBest).length;

  // Issues distribution percentages
  const issueDistribution = [
    { label: "Forward Head Reach", percent: 42, color: "bg-emerald-500" },
    { label: "Thoracic Slouch", percent: 31, color: "bg-amber-400" },
    { label: "Shoulder Imbalance", percent: 18, color: "bg-sky-400" },
    { label: "Screen Proximity", percent: 9, color: "bg-rose-400" },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-2 border-b border-slate-800/60">
        <div>
          <div className="inline-flex items-center gap-1.5 text-emerald-400 text-xs font-mono-code font-bold uppercase">
            <Activity className="w-3.5 h-3.5" />
            <span>Ergonomic Intelligence</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Posture Analytics & Trends
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Biomechanical posture score telemetry, daily alignment streaks, and ergonomic fatigue patterns.
          </p>
        </div>

        {/* Time Filter Pills */}
        <div className="flex items-center p-1 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
          {(["7days", "30days", "all"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition-all ${
                timeRange === range
                  ? "bg-emerald-500 text-slate-950 font-bold shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {range === "7days" ? "Last 7 Days" : range === "30days" ? "30 Days" : "All Time"}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Core Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#0B0F1A] rounded-3xl p-5 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">7-Day Posture Avg</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-heading text-3xl font-extrabold text-white mt-1">
            {weeklyAvg}%
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            <span>+4.2% vs previous cycle</span>
          </div>
        </div>

        <div className="bg-[#0B0F1A] rounded-3xl p-5 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Total Monitored</span>
            <Clock className="w-4 h-4 text-sky-400" />
          </div>
          <div className="font-heading text-3xl font-extrabold text-white mt-1">
            {totalHours} hrs
          </div>
          <div className="text-[11px] text-slate-400">
            Across 7 active workdays
          </div>
        </div>

        <div className="bg-[#0B0F1A] rounded-3xl p-5 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Longest Green Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="font-heading text-3xl font-extrabold text-white mt-1">
            {todayData.longestGoodStreakMin} mins
          </div>
          <div className="text-[11px] text-amber-400 font-medium">
            Without slouch trigger
          </div>
        </div>

        <div className="bg-[#0B0F1A] rounded-3xl p-5 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono-code text-slate-500 uppercase font-bold tracking-wider">Avg Alert Response</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-heading text-3xl font-extrabold text-white mt-1">
            {todayData.alertResponseTimeSec}s
          </div>
          <div className="text-[11px] text-slate-400">
            Rapid spine correction
          </div>
        </div>
      </div>

      {/* Main Charts & Breakdown Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Daily Posture Score Progression Chart */}
        <div className="lg:col-span-8 bg-[#0B0F1A] rounded-[32px] p-6 border border-slate-800 space-y-6 shadow-2xl flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <LineChartIcon className="w-4 h-4 text-emerald-400" />
                <h3 className="font-heading text-base font-bold text-white">
                  Daily Posture Score Progression
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                7-Day alignment trajectory measured across active work sessions
              </p>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center flex-wrap">
              {/* PB Annotations Toggle Button */}
              <button
                onClick={() => setShowPBAnnotations(!showPBAnnotations)}
                className={`px-3 py-1.5 rounded-xl border text-[11px] font-medium flex items-center gap-1.5 transition-all ${
                  showPBAnnotations
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-300 font-bold"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
                title="Toggle Personal Best milestone annotations"
              >
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>PB Highlights ({pbCount})</span>
              </button>

              {/* Style selector */}
              <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-[11px]">
                <button
                  onClick={() => setChartMode("line")}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                    chartMode === "line"
                      ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Smooth Line
                </button>
                <button
                  onClick={() => setChartMode("area")}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                    chartMode === "area"
                      ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Area Glow
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono-code text-slate-300">
                <Target className="w-3 h-3 text-sky-400" />
                <span>Target: <strong className="text-sky-300">85%</strong></span>
              </div>
            </div>
          </div>

          {/* Recharts Responsive Container */}
          <div className="w-full h-80 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {chartMode === "line" ? (
                <LineChart data={chartData} margin={{ top: 38, right: 16, left: -16, bottom: 4 }}>
                  <defs>
                    <linearGradient id="scoreLineGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis
                    dataKey="shortLabel"
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    dy={6}
                  />
                  <YAxis
                    domain={[60, 100]}
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    unit="%"
                    ticks={[60, 70, 80, 85, 90, 100]}
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <ReferenceLine
                    y={85}
                    stroke="#38BDF8"
                    strokeDasharray="4 4"
                    strokeWidth={1.5}
                    label={{
                      value: "Target 85%",
                      position: "insideTopRight",
                      fill: "#38BDF8",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Posture Score"
                    stroke="url(#scoreLineGlow)"
                    strokeWidth={3.5}
                    dot={<CustomizedPBAnnotationDot showAnnotations={showPBAnnotations} />}
                    activeDot={{
                      r: 7.5,
                      fill: "#34D399",
                      stroke: "#05070A",
                      strokeWidth: 2.5,
                    }}
                  />
                </LineChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 38, right: 16, left: -16, bottom: 4 }}>
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis
                    dataKey="shortLabel"
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    dy={6}
                  />
                  <YAxis
                    domain={[60, 100]}
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: "#334155" }}
                    unit="%"
                    ticks={[60, 70, 80, 85, 90, 100]}
                  />
                  <Tooltip content={<CustomChartTooltip />} />
                  <ReferenceLine
                    y={85}
                    stroke="#38BDF8"
                    strokeDasharray="4 4"
                    strokeWidth={1.5}
                    label={{
                      value: "Target 85%",
                      position: "insideTopRight",
                      fill: "#38BDF8",
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#10B981"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#areaGradient)"
                    dot={<CustomizedPBAnnotationDot showAnnotations={showPBAnnotations} />}
                    activeDot={{
                      r: 7,
                      fill: "#34D399",
                      stroke: "#05070A",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Chart Legend & Threshold Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 border-t border-slate-800/80 pt-4">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="flex items-center gap-2">
                <span className="w-3 h-1 rounded-full bg-emerald-400" />
                <span className="text-slate-300 font-medium">Daily Posture Score</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-0.5 border-t-2 border-dashed border-sky-400" />
                <span className="text-slate-400">85% Target Goal</span>
              </span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className="w-2 h-2 rounded-full bg-amber-400 ring-2 ring-amber-400/30" />
                <span className="font-medium">Personal Best Annotations ({pbCount} Milestones)</span>
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono-code text-[11px] text-slate-400">
              <span>All-Time Peak: <strong className="text-amber-400">★ {allTimeMaxScore}%</strong></span>
              <span>•</span>
              <span>Low: <strong className="text-amber-400/80">{Math.min(...analytics.map((d) => d.averageScore))}%</strong></span>
            </div>
          </div>
        </div>

        {/* Issue Frequency Distribution */}
        <div className="lg:col-span-4 bg-[#0B0F1A] rounded-[32px] p-6 border border-slate-800 space-y-5 flex flex-col justify-between shadow-2xl">
          <div>
            <h3 className="font-heading text-base font-bold text-white flex items-center gap-2 mb-4">
              <PieChart className="w-4 h-4 text-emerald-400" />
              Correction Breakdown
            </h3>

            <div className="space-y-3.5">
              {issueDistribution.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium">{item.label}</span>
                    <span className="font-mono-code font-bold text-white">{item.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Forward Head Reach represents 42% of your alerts. Raising your monitor height by 1.5 inches typically eliminates 70% of neck extension.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
