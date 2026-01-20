"use client";

import TrendChart from "../components/TrendChart";

export default function HistoryPage() {
  const mockWeeklyData = [
    { date: "Mon", readiness: 82, sleep: 75, activity: 88 },
    { date: "Tue", readiness: 85, sleep: 78, activity: 92 },
    { date: "Wed", readiness: 79, sleep: 72, activity: 85 },
    { date: "Thu", readiness: 88, sleep: 80, activity: 90 },
    { date: "Fri", readiness: 83, sleep: 76, activity: 87 },
    { date: "Sat", readiness: 90, sleep: 85, activity: 95 },
    { date: "Sun", readiness: 87, sleep: 82, activity: 89 },
  ];

  const mockMonthlyStats = [
    { label: "Avg Readiness", value: "84", trend: "+2%" },
    { label: "Avg Sleep Score", value: "78", trend: "+5%" },
    { label: "Avg Activity", value: "89", trend: "+3%" },
    { label: "Rest Days", value: "2", trend: "Optimal" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
              History
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">View your historical health data</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--text-primary)] hover:bg-[var(--card-border)]">
              Last 7 Days
            </button>
            <button className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--card-border)] hover:text-[var(--text-primary)]">
              Last 30 Days
            </button>
            <button className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--card-border)] hover:text-[var(--text-primary)]">
              Custom Range
            </button>
          </div>
        </header>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          {mockMonthlyStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-4"
            >
              <div className="text-xs text-[var(--text-muted)]">{stat.label}</div>
              <div className="mt-2 flex items-baseline justify-between">
                <div className="font-mono text-2xl font-bold text-[var(--text-primary)]">{stat.value}</div>
                <span className="text-xs text-[var(--oura-teal)]">{stat.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
            <h3 className="mb-4 text-lg font-semibold text-[var(--text-primary)]">Weekly Readiness Trend</h3>
            <TrendChart 
              data={mockWeeklyData.map(d => ({ value: d.readiness }))} 
              color="#00d4aa" 
              height={150} 
            />
            <div className="mt-4 grid grid-cols-3 gap-4 text-center text-xs">
              <div>
                <div className="text-[var(--text-muted)]">Sleep Avg</div>
                <div className="mt-1 font-mono font-semibold text-[var(--text-primary)]">
                  {Math.round(mockWeeklyData.reduce((sum, d) => sum + d.sleep, 0) / mockWeeklyData.length)}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">Activity Avg</div>
                <div className="mt-1 font-mono font-semibold text-[var(--text-primary)]">
                  {Math.round(mockWeeklyData.reduce((sum, d) => sum + d.activity, 0) / mockWeeklyData.length)}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">Readiness Avg</div>
                <div className="mt-1 font-mono font-semibold text-[var(--text-primary)]">
                  {Math.round(mockWeeklyData.reduce((sum, d) => sum + d.readiness, 0) / mockWeeklyData.length)}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
            <h3 className="mb-4 text-lg font-semibold text-[var(--text-primary)]">Recent Activity</h3>
            <div className="space-y-4">
              {mockWeeklyData.slice(-5).reverse().map((day, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-[var(--card-border)] pb-3 last:border-0 last:pb-0">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">{day.date}</div>
                    <div className="text-xs text-[var(--text-muted)]">Readiness: {day.readiness} • Sleep: {day.sleep}</div>
                  </div>
                  <div className="text-sm font-mono text-[var(--oura-teal)]">{day.activity}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
