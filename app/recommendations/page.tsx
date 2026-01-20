"use client";

import { Moon, Footprints, Brain, Heart, Thermometer, Activity, User, Sparkles } from "lucide-react";

const mockRecommendations = [
  {
    id: 1,
    category: "Sleep",
    title: "Improve Sleep Consistency",
    description: "Your sleep schedule varies by more than 2 hours. Try going to bed within a 30-minute window each night.",
    priority: "High",
    icon: Moon,
  },
  {
    id: 2,
    category: "Activity",
    title: "Increase Daily Steps",
    description: "You're averaging 7,200 steps per day. Aim for 10,000 steps to boost your activity score.",
    priority: "Medium",
    icon: Footprints,
  },
  {
    id: 3,
    category: "Recovery",
    title: "Take a Rest Day",
    description: "Your HRV has been declining. Consider a light activity day to allow your body to recover.",
    priority: "High",
    icon: Brain,
  },
  {
    id: 4,
    category: "Heart Rate",
    title: "Morning Heart Rate Elevated",
    description: "Your resting heart rate is 5 bpm higher than usual. Monitor for stress or illness.",
    priority: "Medium",
    icon: Heart,
  },
  {
    id: 5,
    category: "Temperature",
    title: "Body Temperature Normal",
    description: "Your body temperature is within normal range. Keep monitoring for any changes.",
    priority: "Low",
    icon: Thermometer,
  },
  {
    id: 6,
    category: "Readiness",
    title: "Optimal Training Window",
    description: "Your readiness score is high today. This is a great time for intense workouts.",
    priority: "Low",
    icon: Activity,
  },
];

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "High":
      return "text-red-400";
    case "Medium":
      return "text-yellow-400";
    case "Low":
      return "text-[var(--oura-teal)]";
    default:
      return "text-[var(--text-muted)]";
  }
};

export default function RecommendationsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
              Recommendations
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Personalized insights for better health</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-bg)] border border-[var(--card-border)]">
            <User className="h-5 w-5 text-[var(--text-muted)]" />
          </div>
        </header>

        <div className="mb-6 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-[var(--oura-teal)]" />
            <div>
              <h3 className="font-semibold text-[var(--text-primary)]">6 Active Recommendations</h3>
              <p className="text-sm text-[var(--text-muted)]">Based on your recent health data</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockRecommendations.map((rec) => (
            <div
              key={rec.id}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6 hover:border-[var(--oura-teal)]/50 transition-colors"
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <rec.icon className="h-6 w-6 text-[var(--oura-teal)]" />
                  <div>
                    <div className="text-xs font-medium text-[var(--text-muted)]">{rec.category}</div>
                    <h3 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">{rec.title}</h3>
                  </div>
                </div>
                <span className={`text-xs font-medium ${getPriorityColor(rec.priority)}`}>{rec.priority}</span>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{rec.description}</p>
              <button className="mt-4 w-full rounded-lg bg-[var(--oura-teal)]/20 px-4 py-2 text-sm font-medium text-[var(--oura-teal)] hover:bg-[var(--oura-teal)]/30 transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
