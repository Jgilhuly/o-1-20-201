"use client";

import { useState } from "react";
import { MessageSquare, BookOpen, Target, Wrench, Smartphone } from "lucide-react";

const faqItems = [
  {
    id: 1,
    question: "How do I sync my health data?",
    answer: "Your health data syncs automatically when your device is connected. Make sure Bluetooth is enabled and the app is running in the background. You can also manually sync by pulling down on the Today screen.",
  },
  {
    id: 2,
    question: "What does the Readiness score mean?",
    answer: "The Readiness score combines your sleep, activity, and recovery metrics to indicate how ready your body is for physical and mental challenges. Scores above 80 indicate optimal readiness, 60-80 is good, and below 60 suggests you may need more rest.",
  },
  {
    id: 3,
    question: "How is my Sleep score calculated?",
    answer: "Your Sleep score is based on total sleep time, sleep efficiency, restfulness, and sleep stages. Aim for 7-9 hours of quality sleep with good REM and deep sleep distribution for optimal scores.",
  },
  {
    id: 4,
    question: "Why is my HRV important?",
    answer: "Heart Rate Variability (HRV) measures the variation in time between heartbeats. Higher HRV generally indicates better recovery and fitness. It's sensitive to stress, sleep quality, and training load.",
  },
  {
    id: 5,
    question: "How do I change my activity goals?",
    answer: "Go to Settings > Goals to adjust your daily steps target, sleep duration goal, and weekly activity targets. Changes will be reflected immediately in your dashboard.",
  },
  {
    id: 6,
    question: "What should I do if my data looks incorrect?",
    answer: "First, try syncing your device again. If the issue persists, check that your device is properly positioned and charged. For persistent issues, contact support through the app or email support@healthdashboard.com.",
  },
  {
    id: 7,
    question: "Can I export my health data?",
    answer: "Yes! You can export your data in CSV or JSON format from the History page. Click the export button in the top right corner to download your historical data.",
  },
  {
    id: 8,
    question: "How often should I check my metrics?",
    answer: "We recommend checking your daily metrics each morning to understand your readiness for the day. Weekly reviews of trends can help identify patterns and areas for improvement.",
  },
];

export default function HelpPage() {
  const [openItems, setOpenItems] = useState<number[]>([1]);

  const toggleItem = (id: number) => {
    setOpenItems((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
            Help & Support
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">Find answers to common questions</p>
        </header>

        <div className="mb-6 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
          <div className="flex items-start gap-4">
            <MessageSquare className="h-6 w-6 text-[var(--oura-teal)]" />
            <div>
              <h3 className="mb-2 font-semibold text-[var(--text-primary)]">Need more help?</h3>
              <p className="mb-4 text-sm text-[var(--text-muted)]">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              <div className="flex gap-3">
                <button className="rounded-lg bg-[var(--oura-teal)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--oura-teal-dark)] transition-colors">
                  Contact Support
                </button>
                <button className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--card-border)] transition-colors">
                  View Documentation
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">Frequently Asked Questions</h2>
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[var(--card-border)]/50 transition-colors"
              >
                <span className="font-medium text-[var(--text-primary)]">{item.question}</span>
                <span className="text-[var(--text-muted)]">
                  {openItems.includes(item.id) ? "−" : "+"}
                </span>
              </button>
              {openItems.includes(item.id) && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
          <h3 className="mb-4 font-semibold text-[var(--text-primary)]">Quick Links</h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg border border-[var(--card-border)] bg-[var(--background)] p-4 hover:bg-[var(--card-border)] transition-colors"
            >
              <BookOpen className="h-5 w-5 text-[var(--oura-teal)]" />
              <div>
                <div className="font-medium text-[var(--text-primary)]">Getting Started Guide</div>
                <div className="text-xs text-[var(--text-muted)]">Learn the basics</div>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg border border-[var(--card-border)] bg-[var(--background)] p-4 hover:bg-[var(--card-border)] transition-colors"
            >
              <Target className="h-5 w-5 text-[var(--oura-teal)]" />
              <div>
                <div className="font-medium text-[var(--text-primary)]">Understanding Your Scores</div>
                <div className="text-xs text-[var(--text-muted)]">Score explanations</div>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg border border-[var(--card-border)] bg-[var(--background)] p-4 hover:bg-[var(--card-border)] transition-colors"
            >
              <Wrench className="h-5 w-5 text-[var(--oura-teal)]" />
              <div>
                <div className="font-medium text-[var(--text-primary)]">Troubleshooting</div>
                <div className="text-xs text-[var(--text-muted)]">Common issues</div>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-lg border border-[var(--card-border)] bg-[var(--background)] p-4 hover:bg-[var(--card-border)] transition-colors"
            >
              <Smartphone className="h-5 w-5 text-[var(--oura-teal)]" />
              <div>
                <div className="font-medium text-[var(--text-primary)]">Device Setup</div>
                <div className="text-xs text-[var(--text-muted)]">Pairing instructions</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
