"use client";

import { User } from "lucide-react";
import ReadinessWidget from "./widgets/ReadinessWidget";
import SleepWidget from "./widgets/SleepWidget";
import ActivityWidget from "./widgets/ActivityWidget";
import HeartRateWidget from "./widgets/HeartRateWidget";
import HRVWidget from "./widgets/HRVWidget";
import TemperatureWidget from "./widgets/TemperatureWidget";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
              Health Dashboard
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Your wellness metrics at a glance</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-bg)] border border-[var(--card-border)]">
            <User className="h-5 w-5 text-[var(--text-muted)]" />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ReadinessWidget />
          <SleepWidget />
          <ActivityWidget />
          <HeartRateWidget />
          <HRVWidget />
          <TemperatureWidget />
        </div>
      </div>
    </div>
  );
}
