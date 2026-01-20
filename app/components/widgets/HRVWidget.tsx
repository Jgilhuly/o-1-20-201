"use client";

export default function HRVWidget() {
  const hrv = 45;
  const trend = "+3ms";
  const baseline = 42;

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">HRV</h3>
        <span className="text-xs text-[var(--text-muted)]">Balance</span>
      </div>
      <div className="py-4">
        <div className="mb-2 flex items-baseline gap-2">
          <span
            className="text-4xl font-bold"
            style={{ fontFamily: "var(--font-jetbrains-mono)", color: "#00d4aa" }}
          >
            {hrv}
          </span>
          <span className="text-sm text-[var(--text-muted)]">ms</span>
        </div>
        <div className="mb-4 text-xs text-[var(--text-muted)]">Heart Rate Variability</div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">Baseline</span>
            <span className="font-mono text-[var(--text-primary)]">{baseline} ms</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">Trend</span>
            <span className="font-mono text-[var(--oura-teal)]">{trend}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
