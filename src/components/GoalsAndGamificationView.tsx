import React, { useState } from "react";
import {
  Award,
  Check,
  CheckCircle2,
  Clock,
  Cpu,
  Flame,
  Layers,
  Lock,
  LucideIcon,
  Plus,
  Shield,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Achievement, Goal, UserProfile } from "../types/posture";
import confetti from "canvas-confetti";

interface GoalsAndGamificationViewProps {
  goals: Goal[];
  achievements: Achievement[];
  user: UserProfile;
  onUpdateGoals: (goals: Goal[]) => void;
}

export const GoalsAndGamificationView: React.FC<GoalsAndGamificationViewProps> = ({
  goals,
  achievements,
  user,
  onUpdateGoals,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const triggerBadgeCelebration = (ach: Achievement) => {
    if (ach.unlocked) {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const toggleGoal = (id: string) => {
    const updated = goals.map((g) => {
      if (g.id === id) {
        const nextCompleted = !g.completed;
        if (nextCompleted) {
          confetti({ particleCount: 40, spread: 50 });
        }
        return { ...g, completed: nextCompleted };
      }
      return g;
    });
    onUpdateGoals(updated);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Daily Streak & Gamification Stats */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 bg-gradient-to-r from-amber-950/20 via-slate-950/60 to-cyan-950/20 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Streak Counter */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center text-3xl shadow-lg shadow-amber-500/20">
              🔥
            </div>
            <div>
              <span className="text-xs font-mono-code font-bold uppercase text-slate-400">
                Current Posture Streak
              </span>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                {user.streakDays} Days
              </div>
              <span className="text-xs text-amber-400">Keep it active tomorrow!</span>
            </div>
          </div>

          {/* Corrections Made */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-mono-code font-bold uppercase text-slate-400">
                Lifetime Corrections
              </span>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                {user.totalCorrections}
              </div>
              <span className="text-xs text-cyan-300">Spine strain averted</span>
            </div>
          </div>

          {/* Focus Hours */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-mono-code font-bold uppercase text-slate-400">
                Protected Focus Time
              </span>
              <div className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                {user.totalFocusHours}h
              </div>
              <span className="text-xs text-emerald-400">Deep work with good posture</span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Daily & Weekly Goals */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-heading text-xl font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-cyan-400" />
              Active Posture Goals
            </h3>
            <p className="text-xs text-slate-400">
              Targeted behavioral milestones to build subconscious upright sitting habits.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {goals.map((goal) => {
            const percent = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
            return (
              <div
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                  goal.completed
                    ? "bg-emerald-950/20 border-emerald-500/40"
                    : "bg-slate-900/60 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-heading font-bold text-sm text-white">{goal.title}</h4>
                      {goal.completed && (
                        <span className="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Achieved
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{goal.description}</p>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center border transition-all ${
                      goal.completed
                        ? "bg-emerald-500 text-slate-950 border-emerald-400 font-bold"
                        : "border-slate-700 bg-slate-800 text-transparent"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-code">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-slate-200 font-semibold">
                      {goal.currentValue} / {goal.targetValue} {goal.unit} ({percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        goal.completed
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                          : "bg-gradient-to-r from-cyan-500 to-indigo-500"
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Badges Showcase */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
        <div className="space-y-1">
          <h3 className="font-heading text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            Milestone Badges & Honors
          </h3>
          <p className="text-xs text-slate-400">
            Click on unlocked badges to trigger achievement celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              onClick={() => triggerBadgeCelebration(ach)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                ach.unlocked
                  ? "bg-slate-900/80 border-amber-500/30 hover:border-amber-500/50 shadow-md shadow-amber-500/5"
                  : "bg-slate-950/60 border-slate-800/80 opacity-60"
              }`}
            >
              <div className="flex items-center gap-3.5 mb-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl border ${
                    ach.unlocked
                      ? "bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 border-amber-500/40 text-amber-300"
                      : "bg-slate-800 border-slate-700 text-slate-500"
                  }`}
                >
                  {ach.unlocked ? "🏆" : <Lock className="w-5 h-5" />}
                </div>

                <div>
                  <h4 className="font-heading font-bold text-sm text-white">{ach.title}</h4>
                  <span className="text-[11px] font-mono-code text-slate-400">
                    {ach.unlocked ? `Unlocked ${ach.unlockedAt}` : "In Progress"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300">{ach.description}</p>

              {!ach.unlocked && (
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-[11px] font-mono-code text-slate-400">
                    <span>Progress</span>
                    <span>
                      {ach.progress} / {ach.maxProgress}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 rounded-full"
                      style={{ width: `${(ach.progress / ach.maxProgress) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
