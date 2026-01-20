"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, Lightbulb, Settings, HelpCircle } from "lucide-react";

const navItems = [
  { href: "/today", label: "Today", icon: LayoutDashboard },
  { href: "/history", label: "History", icon: Calendar },
  { href: "/recommendations", label: "Recommendations", icon: Lightbulb },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help", icon: HelpCircle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 border-r border-[var(--card-border)] bg-[var(--card-bg)] p-6">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
          Health Dashboard
        </h2>
        <p className="mt-1 text-xs text-[var(--text-muted)]">Your wellness metrics</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === "/today" && pathname === "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[var(--oura-teal)]/20 text-[var(--oura-teal)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--card-border)] hover:text-[var(--text-primary)]"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
