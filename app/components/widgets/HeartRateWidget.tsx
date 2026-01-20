"use client";

import TrendChart from "../TrendChart";

export default function HeartRateWidget() {
  const restingHR = 62;
  const avgHR = 68;
  
  const trendData = [
    { value: 58 },
    { value: 60 },
    { value: 62 },
    { value: 64 },
    { value: 63 },
    { value: 62 },
    { value: 61 },
    { value: 62 },
  ];

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Heart Rate</h3>
        <span className="text-xs text-[var(--text-muted)]">24h avg</span>
      </div>
      <div className="py-4">
        <div className="mb-2 flex items-baseline gap-2">
          <span
            className="text-4xl font-bold"
            style={{ fontFamily: "var(--font-jetbrains-mono)", color: "#00d4aa" }}
          >
            {restingHR}
          </span>
          <span className="text-sm text-[var(--text-muted)]">bpm</span>
        </div>
        <div className="mb-4 text-xs text-[var(--text-muted)]">Resting heart rate</div>
        <div className="mb-2">
          <TrendChart data={trendData} color="#00d4aa" height={50} />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-[var(--text-muted)]">Avg: {avgHR} bpm</span>
          <span className="text-[var(--oura-teal)]">↓ 2 bpm</span>
        </div>
      </div>
    </div>
  );
}
