"use client";

import { useState } from "react";
import type { UserRole, DailyGoal } from "@/lib/types";

type Badge = { id: string; name: string; description: string; earned: boolean; icon: string };

type Props = {
  displayName: string;
  email: string;
  role: UserRole;
  dailyGoal: DailyGoal;
  totalXP: number;
  streak: number;
  studyDays: number;
  totalAttempts: number;
  badges: Badge[];
  userId: string;
};

const XP_LEVELS = [
  { level: 1, name: "Beginner", min: 0 },
  { level: 2, name: "Practiser", min: 50 },
  { level: 3, name: "Scholar", min: 150 },
  { level: 4, name: "Expert", min: 350 },
  { level: 5, name: "Champion", min: 700 },
  { level: 6, name: "Master", min: 1200 },
];

function getLevel(xp: number) {
  let current = XP_LEVELS[0];
  let next = XP_LEVELS[1];
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].min) {
      current = XP_LEVELS[i];
      next = XP_LEVELS[i + 1] ?? null!;
      break;
    }
  }
  return { current, next };
}

export default function ProfileClient(props: Props) {
  const { displayName, email, role, totalXP, streak, studyDays, totalAttempts, badges } = props;
  const [activeTab, setActiveTab] = useState<"overview" | "badges" | "settings">("overview");

  const initials = displayName.split(" ").slice(0, 2).map((n) => n[0]?.toUpperCase() ?? "").join("") || "?";
  const earnedBadges = badges.filter((b) => b.earned);
  const { current: level, next: nextLevel } = getLevel(totalXP);
  const xpToNext = nextLevel ? nextLevel.min - totalXP : 0;
  const xpProgress = nextLevel
    ? ((totalXP - level.min) / (nextLevel.min - level.min)) * 100
    : 100;

  const tabs = ["overview", "badges", "settings"] as const;

  return (
    <div className="max-w-2xl">
      {/* Profile header */}
      <div className="flex items-center gap-5">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand text-2xl font-extrabold text-white shadow-[0_6px_20px_rgba(100,85,245,.35)]">
          {initials}
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-ink">{displayName}</h1>
          <p className="text-sm text-muted">{email}</p>
          <span className="mt-1 inline-block rounded-full bg-brand-wash px-3 py-0.5 text-xs font-semibold capitalize text-brand">
            {role}
          </span>
        </div>
      </div>

      {/* XP & level */}
      <div className="mt-6 rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Level {level.level}</p>
            <p className="mt-0.5 text-xl font-extrabold text-ink">{level.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-extrabold tabular-nums text-brand">{totalXP} XP</p>
            {nextLevel && <p className="text-xs text-muted">{xpToNext} XP to {nextLevel.name}</p>}
          </div>
        </div>
        {nextLevel && (
          <div className="mt-4 overflow-hidden rounded-full bg-rule h-2.5">
            <div
              className="h-full rounded-full bg-brand transition-all"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-rule bg-sheet p-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-gold">{streak}</p>
          <p className="text-xs text-muted">day streak 🔥</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet p-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ink">{studyDays}</p>
          <p className="text-xs text-muted">study days</p>
        </div>
        <div className="rounded-2xl border border-rule bg-sheet p-4 text-center shadow-sm">
          <p className="text-2xl font-extrabold tabular-nums text-ink">{totalAttempts}</p>
          <p className="text-xs text-muted">questions done</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-b border-rule">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-3 text-sm font-semibold capitalize transition-colors ${
                activeTab === t ? "border-b-2 border-brand text-brand" : "text-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div className="mt-5">
          <h2 className="mb-3 font-bold text-ink">Recent badges</h2>
          {earnedBadges.length === 0 ? (
            <p className="text-sm text-muted">Complete more practice to earn badges.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {earnedBadges.slice(0, 6).map((badge) => (
                <div
                  key={badge.id}
                  className="flex items-center gap-2 rounded-xl border border-rule bg-sheet px-4 py-2.5 shadow-sm"
                >
                  <span className="text-xl">{badge.icon}</span>
                  <div>
                    <p className="text-sm font-bold text-ink">{badge.name}</p>
                    <p className="text-xs text-muted">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Badges */}
      {activeTab === "badges" && (
        <div className="mt-5">
          <div className="grid gap-3 sm:grid-cols-2">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className={`flex items-center gap-3 rounded-xl border p-4 ${
                  badge.earned
                    ? "border-rule bg-sheet shadow-sm"
                    : "border-rule/50 bg-paper opacity-50"
                }`}
              >
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <p className="font-bold text-ink">{badge.name}</p>
                  <p className="text-xs text-muted">{badge.description}</p>
                  {badge.earned && (
                    <span className="mt-1 inline-block rounded-full bg-ok-wash px-2 py-0.5 text-xs font-semibold text-ok">
                      Earned
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-rule bg-sheet p-5">
            <h2 className="font-bold text-ink">Account</h2>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Email</span>
                <span className="font-medium text-ink">{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Role</span>
                <span className="font-medium capitalize text-ink">{role}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-rule bg-sheet p-5">
            <h2 className="font-bold text-ink">Privacy</h2>
            <p className="mt-1 text-sm text-muted">
              Your scores and attempts are private. Only teachers assigned to you can see your progress.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
