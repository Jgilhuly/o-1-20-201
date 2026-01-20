"use client";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
            Settings
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">Manage your preferences and account</p>
        </header>

        <div className="space-y-6">
          {/* Notifications Section */}
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
            <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[var(--text-primary)]">Daily Summary</div>
                  <div className="text-sm text-[var(--text-muted)]">Receive daily health summary emails</div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" defaultChecked />
                  <div className="peer h-6 w-11 rounded-full bg-[var(--card-border)] after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[var(--oura-teal)] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[var(--text-primary)]">Goal Reminders</div>
                  <div className="text-sm text-[var(--text-muted)]">Get notified when you're close to your goals</div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" defaultChecked />
                  <div className="peer h-6 w-11 rounded-full bg-[var(--card-border)] after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[var(--oura-teal)] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-[var(--text-primary)]">Low Readiness Alerts</div>
                  <div className="text-sm text-[var(--text-muted)]">Alert when readiness score drops below 60</div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input type="checkbox" className="peer sr-only" />
                  <div className="peer h-6 w-11 rounded-full bg-[var(--card-border)] after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-[var(--oura-teal)] peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Goals Section */}
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
            <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">Goals</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  Daily Steps Target
                </label>
                <input
                  type="number"
                  defaultValue="10000"
                  className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--oura-teal)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  Sleep Duration Target (hours)
                </label>
                <input
                  type="number"
                  defaultValue="8"
                  step="0.5"
                  className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--oura-teal)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">
                  Weekly Activity Goal
                </label>
                <select className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--oura-teal)] focus:outline-none">
                  <option>Moderate (150 min/week)</option>
                  <option>Active (300 min/week)</option>
                  <option>Very Active (450 min/week)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Account Section */}
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
            <h2 className="mb-4 text-xl font-semibold text-[var(--text-primary)]">Account</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">Email</label>
                <input
                  type="email"
                  defaultValue="user@example.com"
                  className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--oura-teal)] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-[var(--text-primary)]">Time Zone</label>
                <select className="w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-4 py-2 text-[var(--text-primary)] focus:border-[var(--oura-teal)] focus:outline-none">
                  <option>Pacific Time (PT)</option>
                  <option>Mountain Time (MT)</option>
                  <option>Central Time (CT)</option>
                  <option>Eastern Time (ET)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <button className="rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] px-6 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--card-border)] transition-colors">
              Cancel
            </button>
            <button className="rounded-lg bg-[var(--oura-teal)] px-6 py-2 text-sm font-medium text-white hover:bg-[var(--oura-teal-dark)] transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
