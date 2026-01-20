import ReadinessWidget from "../components/widgets/ReadinessWidget";
import SleepWidget from "../components/widgets/SleepWidget";
import ActivityWidget from "../components/widgets/ActivityWidget";
import HeartRateWidget from "../components/widgets/HeartRateWidget";
import HRVWidget from "../components/widgets/HRVWidget";
import TemperatureWidget from "../components/widgets/TemperatureWidget";

export type WidgetId = "readiness" | "sleep" | "activity" | "heartRate" | "hrv" | "temperature";

export const DEFAULT_WIDGET_ORDER: WidgetId[] = [
  "readiness",
  "sleep",
  "activity",
  "heartRate",
  "hrv",
  "temperature",
];

export const WIDGET_COMPONENTS: Record<WidgetId, React.ComponentType> = {
  readiness: ReadinessWidget,
  sleep: SleepWidget,
  activity: ActivityWidget,
  heartRate: HeartRateWidget,
  hrv: HRVWidget,
  temperature: TemperatureWidget,
};

const STORAGE_KEY = "widget-order";

export function getWidgetOrder(): WidgetId[] {
  if (typeof window === "undefined") {
    return DEFAULT_WIDGET_ORDER;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as WidgetId[];
      // Validate that all default widgets are present
      const validOrder = parsed.filter((id) => DEFAULT_WIDGET_ORDER.includes(id));
      const missing = DEFAULT_WIDGET_ORDER.filter((id) => !parsed.includes(id));
      return [...validOrder, ...missing];
    }
  } catch (error) {
    console.error("Failed to load widget order from localStorage:", error);
  }

  return DEFAULT_WIDGET_ORDER;
}

export function saveWidgetOrder(order: WidgetId[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  } catch (error) {
    console.error("Failed to save widget order to localStorage:", error);
  }
}
