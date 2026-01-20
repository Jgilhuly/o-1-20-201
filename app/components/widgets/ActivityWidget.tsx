"use client";

import ScoreRing from "../ScoreRing";

export default function ActivityWidget() {
  const activityScore = 92;
  const steps = 12450;
  const calories = 2840;
  const activeTime = 45;

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Activity</h3>
        <span className="text-xs text-[var(--text-muted)]">Today</span>
      </div>
      <div className="flex items-center justify-center py-4">
        <ScoreRing score={activityScore} />
      </div>
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Steps</span>
          <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
            {steps.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Calories</span>
          <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
            {calories.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Active Time</span>
          <span className="font-mono text-base font-semibold text-[var(--text-primary)]">{activeTime} min</span>
        </div>
      </div>
    </div>
  );
}
