"use client";

import ScoreRing from "../ScoreRing";

export default function SleepWidget() {
  const sleepScore = 78;
  const deepSleep = 2.5;
  const remSleep = 1.8;
  const lightSleep = 4.2;
  const totalSleep = deepSleep + remSleep + lightSleep;

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Sleep</h3>
        <span className="text-xs text-[var(--text-muted)]">Last night</span>
      </div>
      <div className="flex items-center justify-center py-4">
        <ScoreRing score={sleepScore} />
      </div>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Total Sleep</span>
          <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
            {totalSleep.toFixed(1)}h
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Deep</span>
          <span className="font-mono text-sm text-[var(--text-primary)]">{deepSleep.toFixed(1)}h</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">REM</span>
          <span className="font-mono text-sm text-[var(--text-primary)]">{remSleep.toFixed(1)}h</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Light</span>
          <span className="font-mono text-sm text-[var(--text-primary)]">{lightSleep.toFixed(1)}h</span>
        </div>
      </div>
    </div>
  );
}
