"use client";

import ScoreRing from "../ScoreRing";

export default function ReadinessWidget() {
  const readinessScore = 85;
  const status = readinessScore >= 80 ? "Optimal" : readinessScore >= 60 ? "Good" : "Pay Attention";

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Readiness</h3>
        <span className="rounded-full bg-[var(--oura-teal)]/20 px-3 py-1 text-xs font-medium text-[var(--oura-teal)]">
          {status}
        </span>
      </div>
      <div className="flex items-center justify-center py-4">
        <ScoreRing score={readinessScore} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-xs text-[var(--text-muted)]">Sleep</div>
          <div className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">78</div>
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">Activity</div>
          <div className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">92</div>
        </div>
        <div>
          <div className="text-xs text-[var(--text-muted)]">HRV</div>
          <div className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">45ms</div>
        </div>
      </div>
    </div>
  );
}
