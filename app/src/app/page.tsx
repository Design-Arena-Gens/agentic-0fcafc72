"use client";

import { useState } from "react";
import {
  BoltIcon,
  FireIcon,
  HeartIcon,
  PlayCircleIcon,
  UserCircleIcon,
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  SparklesIcon,
  CheckCircleIcon,
  ChatBubbleLeftEllipsisIcon
} from "@heroicons/react/24/solid";
import { TabBar } from "@/components/tab-bar";
import { MobileShell } from "@/components/mobile-shell";
import { ProgressRing } from "@/components/progress-ring";
import { StatCard } from "@/components/stat-card";
import clsx from "clsx";

const tabs = [
  { id: "dashboard", label: "Home", icon: <BoltIcon className="h-5 w-5" /> },
  { id: "training", label: "Train", icon: <FireIcon className="h-5 w-5" /> },
  { id: "progress", label: "Progress", icon: <HeartIcon className="h-5 w-5" /> },
  { id: "coach", label: "Coach", icon: <UserCircleIcon className="h-5 w-5" /> }
] as const;

const quickActions = [
  {
    id: "quick-start",
    label: "Quick Start",
    description: "10 min mobility reboot",
    icon: <PlayCircleIcon className="h-6 w-6" />
  },
  {
    id: "recovery",
    label: "Recovery",
    description: "Breathwork & stretch",
    icon: <SparklesIcon className="h-6 w-6" />
  },
  {
    id: "sync",
    label: "Sync Health",
    description: "Connect wearables",
    icon: <ArrowTopRightOnSquareIcon className="h-6 w-6" />
  }
] as const;

const workouts = [
  {
    title: "HIIT Power Burn",
    focus: "Full body",
    duration: 28,
    intensity: "High",
    energy: 340
  },
  {
    title: "Core Stability",
    focus: "Core & balance",
    duration: 18,
    intensity: "Medium",
    energy: 210
  },
  {
    title: "Mobility Flow",
    focus: "Flexibility",
    duration: 22,
    intensity: "Low",
    energy: 160
  }
] as const;

const coachMessages = [
  {
    id: 1,
    title: "Coach Maya",
    snippet: "You crushed the intervals today. Ready for a recovery session?",
    timeAgo: "12m ago"
  },
  {
    id: 2,
    title: "Sleep sync",
    snippet: "Your HRV improved 8% overnight. Here's what that means...",
    timeAgo: "1h ago"
  },
  {
    id: 3,
    title: "Fuel strategy",
    snippet: "Dial in carbs before tomorrow's long run to avoid energy dips.",
    timeAgo: "3h ago"
  }
];

const habits = [
  {
    id: 1,
    label: "Morning hydration",
    streak: 18,
    completed: true
  },
  {
    id: 2,
    label: "Daily mobility",
    streak: 11,
    completed: false
  },
  {
    id: 3,
    label: "Lights out by 10:30",
    streak: 7,
    completed: true
  }
];

export default function Page() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("dashboard");

  const totalHabits = habits.length;
  const completedHabits = habits.filter((habit) => habit.completed).length;
  const streakSummary = Math.round((completedHabits / totalHabits) * 100);

  return (
    <MobileShell>
      <div className="flex flex-1 flex-col">
        <header className="px-7 pt-10">
          <div className="flex items-center justify-between text-sm text-slate-300">
            <span>Thu, Nov 7</span>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full bg-slate-900/50 px-3 py-1 text-[11px] uppercase tracking-wide text-primary-300">
                <span className="inline-flex size-1.5 animate-pulse rounded-full bg-emerald-400" />
                Synced
              </div>
              <span className="rounded-full border border-slate-800/80 bg-slate-900/80 px-2 py-1 text-[11px] text-slate-400">
                Level 12
              </span>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-sm text-slate-300">Welcome back</p>
            <h1 className="mt-1 text-3xl font-semibold text-white">PulseFit Daily</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-7 pb-8 pt-6">
          {activeTab === "dashboard" && (
            <div className="flex flex-col gap-6">
              <section className="grid grid-cols-1 gap-4">
                <StatCard
                  title="Daily Energy"
                  value="742 kcal"
                  trend={{ label: "+14% vs avg", direction: "up" }}
                  icon={<FireIcon className="h-8 w-8" />}
                />
                <div className="overflow-hidden rounded-3xl bg-slate-900/70">
                  <div className="flex items-center gap-6 px-6 py-6">
                    <ProgressRing value={82} size={120} />
                    <div className="space-y-4 text-sm text-slate-300">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-slate-400">Week focus</p>
                        <p className="text-lg font-semibold text-white">Strength & conditioning</p>
                      </div>
                      <ul className="space-y-2 text-xs">
                        <li className="flex items-center gap-2">
                          <span className="inline-flex size-2 rounded-full bg-primary-400" />
                          Finish 3 power sessions
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="inline-flex size-2 rounded-full bg-emerald-400" />
                          Sleep 7.5h avg
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="inline-flex size-2 rounded-full bg-amber-300" />
                          Fuel 45g carbs pre-workout
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Quick actions</h2>
                  <button className="text-xs font-semibold text-primary-300 hover:text-primary-200">
                    Manage
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {quickActions.map((action) => (
                    <button
                      key={action.id}
                      className="flex items-center justify-between rounded-3xl bg-slate-900/70 px-5 py-4 text-left text-sm text-slate-200 transition hover:bg-slate-900/90"
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex size-10 items-center justify-center rounded-2xl bg-primary-500/20 text-primary-200">
                          {action.icon}
                        </span>
                        <div>
                          <p className="font-semibold text-white">{action.label}</p>
                          <p className="text-xs text-slate-400">{action.description}</p>
                        </div>
                      </div>
                      <ArrowTopRightOnSquareIcon className="h-5 w-5 text-slate-500" />
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === "training" && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-900/70 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-400">Next session</p>
                    <h2 className="mt-1 text-xl font-semibold text-white">Tempo Intervals</h2>
                  </div>
                  <div className="text-right text-xs text-slate-400">
                    <p>Tomorrow · 6:30 AM</p>
                    <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-300">
                      <ClockIcon className="h-4 w-4" /> 45 min focus
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-3 py-1 text-primary-200">
                    <BoltIcon className="h-4 w-4" /> Speed
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1 text-amber-200">
                    <HeartIcon className="h-4 w-4" /> Zone 3
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-1 text-rose-200">
                    <FireIcon className="h-4 w-4" /> High burn
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  Recommended for today
                </h2>
                <div className="space-y-3">
                  {workouts.map((workout) => (
                    <article
                      key={workout.title}
                      className="flex items-center justify-between rounded-3xl bg-slate-900/70 px-5 py-4 text-sm text-slate-200"
                    >
                      <div className="space-y-1">
                        <h3 className="text-base font-semibold text-white">{workout.title}</h3>
                        <p className="text-xs text-slate-400">{workout.focus}</p>
                        <div className="flex gap-2 text-[11px] text-slate-400">
                          <span>{workout.duration} min</span>
                          <span>•</span>
                          <span>{workout.intensity} intensity</span>
                          <span>•</span>
                          <span>{workout.energy} kcal</span>
                        </div>
                      </div>
                      <button className="rounded-full bg-primary-500 px-4 py-2 text-xs font-semibold text-white">
                        Start
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "progress" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <StatCard
                  title="Training streak"
                  value="12 days"
                  trend={{ label: "+4 vs last week", direction: "up" }}
                  icon={<CheckCircleIcon className="h-8 w-8" />}
                  accent="from-emerald-500/20 to-emerald-500/0"
                />
                <div className="rounded-3xl bg-slate-900/70 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-400">Habit consistency</p>
                      <h3 className="text-2xl font-semibold text-white">{streakSummary}%</h3>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <p>Rolling 7-day average</p>
                      <p>Tap to view detail</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {habits.map((habit) => (
                      <div
                        key={habit.id}
                        className={clsx(
                          "flex items-center justify-between rounded-2xl px-4 py-3",
                          habit.completed ? "bg-emerald-500/10" : "bg-slate-800/60"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={clsx(
                              "inline-flex size-8 items-center justify-center rounded-2xl border",
                              habit.completed
                                ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-300"
                                : "border-slate-700 bg-slate-800 text-slate-500"
                            )}
                          >
                            <CheckCircleIcon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-sm font-medium text-white">{habit.label}</p>
                            <p className="text-xs text-slate-400">{habit.streak}-day streak</p>
                          </div>
                        </div>
                        <span className="text-xs text-slate-400">{habit.completed ? "Done" : "Pending"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "coach" && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-gradient-to-br from-primary-500/30 to-primary-500/5 p-5">
                <p className="text-xs uppercase tracking-widest text-slate-200">AI coach insights</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  &ldquo;Adapt your tempo run tomorrow to 82% effort. Your recovery score suggests a lighter load.&rdquo;
                </h2>
                <button className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
                  <ChatBubbleLeftEllipsisIcon className="h-4 w-4" />
                  Ask follow-up
                </button>
              </div>
              <div className="space-y-3">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
                  Recent updates
                </h3>
                <div className="space-y-3">
                  {coachMessages.map((message) => (
                    <article
                      key={message.id}
                      className="rounded-3xl bg-slate-900/70 px-5 py-4 text-sm text-slate-200"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-base font-semibold text-white">{message.title}</h4>
                          <p className="mt-1 text-xs text-slate-400">{message.snippet}</p>
                        </div>
                        <span className="text-[11px] text-slate-500">{message.timeAgo}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="px-6 pb-6">
          <TabBar
            items={tabs}
            activeId={activeTab}
            onTabChange={(id) => setActiveTab(id as (typeof tabs)[number]["id"])}
          />
        </footer>
      </div>
    </MobileShell>
  );
}
