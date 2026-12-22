"use client";

import { useState, useTransition, useRef } from "react";
import type { UserRole, DailyGoal } from "@/lib/types";
import { updateProfile, addExamDate, deleteExamDate } from "./actions";

type Badge = { id: string; name: string; description: string; earned: boolean; icon: string };
type ExamDate = { id: string; subject_name: string; paper_name: string | null; exam_date: string };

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
  examDates: ExamDate[];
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
  let next: (typeof XP_LEVELS)[0] | null = XP_LEVELS[1];
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].min) {
      current = XP_LEVELS[i];
      next = XP_LEVELS[i + 1] ?? null;
      break;
    }
  }
  return { current, next };
}

export default function ProfileClient(props: Props) {
  const { displayName: initialName, email, role, dailyGoal: initialGoal, totalXP, streak, studyDays, totalAttempts, badges, examDates: initialExams } = props;
  const [activeTab, setActiveTab] = useState<"overview" | "badges" | "settings">("overview");

  // Settings state
  const [displayName, setDisplayName] = useState(initialName);
  const [dailyGoal, setDailyGoal] = useState<DailyGoal>(initialGoal);
  const [settingsMsg, setSettingsMsg] = useState("");
  const [savePending, startSave] = useTransition();

  // Exam dates state
  const [examDates, setExamDates] = useState<ExamDate[]>(initialExams);
  const [examPending, startExam] = useTransition();
  const [examMsg, setExamMsg] = useState("");
  const examFormRef = useRef<HTMLFormElement>(null);

  const initials = displayName.split(" ").slice(0, 2).map((n) => n[0]?.toUpperCase() ?? "").join("") || "?";
  const earnedBadges = badges.filter((b) => b.earned);
  const { current: level, next: nextLevel } = getLevel(totalXP);
  const xpToNext = nextLevel ? nextLevel.min - totalXP : 0;
  const xpProgress = nextLevel ? ((totalXP - level.min) / (nextLevel.min - level.min)) * 100 : 100;
  const tabs = ["overview", "badges", "settings"] as const;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData();
    fd.set("displayName", displayName);
    fd.set("dailyGoal", dailyGoal);
    setSettingsMsg("");
    startSave(async () => {
      const result = await updateProfile(fd);
      setSettingsMsg(result.error ?? "Saved!");
    });
  }

  function handleAddExam(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(examFormRef.current!);
    setExamMsg("");
    startExam(async () => {
      const result = await addExamDate(fd);
      if (result.error) {
        setExamMsg(result.error);
      } else {
        examFormRef.current?.reset();
        setExamMsg("Exam added.");
        // Optimistic: re-fetch by reloading isn't necessary; next server visit will update
      }
    });
  }

  function handleDeleteExam(id: string) {
    setExamDates((prev) => prev.filter((e) => e.id !== id));
    startExam(async () => {
      await deleteExamDate(id);
    });
  }

  function daysLeft(examDate: string) {
    return Math.round((new Date(examDate + "T00:00:00").getTime() - Date.now()) / 86_400_000);
  }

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
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${xpProgress}%` }} />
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
                <div key={badge.id} className="flex items-center gap-2 rounded-xl border border-rule bg-sheet px-4 py-2.5 shadow-sm">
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
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`flex items-center gap-3 rounded-xl border p-4 ${
                badge.earned ? "border-rule bg-sheet shadow-sm" : "border-rule/50 bg-paper opacity-50"
              }`}
            >
              <span className="text-2xl">{badge.icon}</span>
              <div>
                <p className="font-bold text-ink">{badge.name}</p>
                <p className="text-xs text-muted">{badge.description}</p>
                {badge.earned && (
                  <span className="mt-1 inline-block rounded-full bg-ok-wash px-2 py-0.5 text-xs font-semibold text-ok">Earned</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Settings */}
      {activeTab === "settings" && (
        <div className="mt-5 space-y-4">
          {/* Profile form */}
          <div className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
            <h2 className="font-bold text-ink">Profile</h2>
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink mb-1" htmlFor="displayName">
                  Display name
                </label>
                <input
                  id="displayName"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={50}
                  className="w-full rounded-xl border border-rule bg-paper px-4 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Daily XP goal</label>
                <div className="flex gap-3">
                  {(["casual", "regular", "serious"] as DailyGoal[]).map((g) => (
                    <label key={g} className={`flex flex-1 cursor-pointer flex-col items-center rounded-xl border p-3 transition-colors ${dailyGoal === g ? "border-brand bg-brand-wash" : "border-rule bg-paper hover:border-brand/50"}`}>
                      <input type="radio" name="dailyGoal" value={g} checked={dailyGoal === g} onChange={() => setDailyGoal(g)} className="sr-only" />
                      <span className="text-xs font-bold uppercase tracking-widest text-muted">{g}</span>
                      <span className="mt-0.5 text-sm font-extrabold text-ink">
                        {g === "casual" ? "30" : g === "regular" ? "60" : "100"} XP
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={savePending}
                  className="rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-50"
                >
                  {savePending ? "Saving…" : "Save changes"}
                </button>
                {settingsMsg && (
                  <p className={`text-sm font-medium ${settingsMsg === "Saved!" ? "text-ok" : "text-red"}`}>
                    {settingsMsg}
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* Account info */}
          <div className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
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

          {/* Exam dates */}
          <div className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
            <h2 className="font-bold text-ink">Upcoming exams</h2>
            <p className="mt-1 text-xs text-muted">Add exams to see countdown timers on your dashboard.</p>

            {examDates.length > 0 && (
              <div className="mt-3 divide-y divide-rule rounded-xl border border-rule overflow-hidden">
                {examDates.map((e) => {
                  const dl = daysLeft(e.exam_date);
                  return (
                    <div key={e.id} className="flex items-center justify-between gap-4 px-4 py-3">
                      <div>
                        <p className="text-sm font-bold text-ink">{e.subject_name}</p>
                        <p className="text-xs text-muted">
                          {e.paper_name ? `${e.paper_name} · ` : ""}
                          {new Date(e.exam_date + "T00:00:00").toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-bold tabular-nums ${dl <= 0 ? "text-muted" : dl <= 7 ? "text-red" : dl <= 30 ? "text-warning" : "text-ok"}`}>
                          {dl <= 0 ? "Passed" : `${dl}d`}
                        </span>
                        <button
                          onClick={() => handleDeleteExam(e.id)}
                          className="text-muted hover:text-red transition-colors"
                          title="Remove exam"
                        >
                          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <form ref={examFormRef} onSubmit={handleAddExam} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <input
                name="subjectName"
                type="text"
                placeholder="Subject (e.g. Pure Maths 1)"
                required
                className="rounded-xl border border-rule bg-paper px-4 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
              <input
                name="examDate"
                type="date"
                required
                min={new Date().toISOString().slice(0, 10)}
                className="rounded-xl border border-rule bg-paper px-4 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
              <button
                type="submit"
                disabled={examPending}
                className="rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-50"
              >
                Add
              </button>
              <input
                name="paperName"
                type="text"
                placeholder="Paper (optional, e.g. Paper 1)"
                className="rounded-xl border border-rule bg-paper px-4 py-2.5 text-sm text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand sm:col-span-2"
              />
              {examMsg && (
                <p className={`text-xs font-medium sm:col-span-3 ${examMsg === "Exam added." ? "text-ok" : "text-red"}`}>
                  {examMsg}
                </p>
              )}
            </form>
          </div>

          {/* Privacy */}
          <div className="rounded-2xl border border-rule bg-sheet p-5 shadow-sm">
            <h2 className="font-bold text-ink">Privacy</h2>
            <p className="mt-1 text-sm text-muted">
              Your scores and attempts are private. Only teachers assigned to you can see your progress. Photos of your working are never stored.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
