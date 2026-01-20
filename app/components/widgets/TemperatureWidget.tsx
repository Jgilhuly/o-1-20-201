"use client";

import TrendChart from "../TrendChart";

export default function TemperatureWidget() {
  const deviation = 0.2;
  const baseline = 36.5;
  const current = baseline + deviation;

  const trendData = [
    { value: 0.1 },
    { value: 0.0 },
    { value: -0.1 },
    { value: 0.0 },
    { value: 0.1 },
    { value: 0.2 },
    { value: 0.3 },
    { value: 0.2 },
  ];

  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 shadow-lg backdrop-blur-sm">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">Body Temperature</h3>
        <span className="text-xs text-[var(--text-muted)]">Weekly</span>
      </div>
      <div className="py-4">
        <div className="mb-2 flex items-baseline gap-2">
          <span
            className="text-4xl font-bold"
            style={{ fontFamily: "var(--font-jetbrains-mono)", color: "#f39c12" }}
          >
            {deviation > 0 ? "+" : ""}
            {deviation.toFixed(1)}
          </span>
          <span className="text-sm text-[var(--text-muted)]">°C</span>
        </div>
        <div className="mb-4 text-xs text-[var(--text-muted)]">
          Deviation from baseline ({baseline.toFixed(1)}°C)
        </div>
        <div className="mb-2">
          <TrendChart data={trendData} color="#f39c12" height={50} />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-[var(--text-muted)]">Current: {current.toFixed(1)}°C</span>
          <span className="text-[var(--oura-teal)]">Normal range</span>
        </div>
      </div>
    </div>
  );
}
