"use client";

import { useState, useEffect } from "react";
import { DndContext, closestCenter, DragEndEvent } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { Settings } from "lucide-react";
import { User } from "lucide-react";
import SortableWidget from "../components/SortableWidget";
import {
  getWidgetOrder,
  saveWidgetOrder,
  WIDGET_COMPONENTS,
  type WidgetId,
} from "../lib/widgetConfig";

export default function TodayPage() {
  const [widgetOrder, setWidgetOrder] = useState<WidgetId[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    setWidgetOrder(getWidgetOrder());
  }, []);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = widgetOrder.indexOf(active.id as WidgetId);
    const newIndex = widgetOrder.indexOf(over.id as WidgetId);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newOrder = [...widgetOrder];
      const [removed] = newOrder.splice(oldIndex, 1);
      newOrder.splice(newIndex, 0, removed);

      setWidgetOrder(newOrder);
      saveWidgetOrder(newOrder);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--background)] p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
              Today
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">Your wellness metrics at a glance</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`flex h-10 items-center gap-2 rounded-lg border px-4 transition-colors ${
                isEditMode
                  ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                  : "bg-[var(--card-bg)] border-[var(--card-border)] text-[var(--text-primary)] hover:bg-[var(--card-01)]"
              }`}
            >
              <Settings className="h-4 w-4" />
              <span className="text-sm font-medium">{isEditMode ? "Done" : "Edit"}</span>
            </button>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--card-bg)] border border-[var(--card-border)]">
              <User className="h-5 w-5 text-[var(--text-muted)]" />
            </div>
          </div>
        </header>

        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={widgetOrder} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {widgetOrder.map((widgetId) => {
                const WidgetComponent = WIDGET_COMPONENTS[widgetId];
                return (
                  <SortableWidget key={widgetId} id={widgetId} isEditMode={isEditMode}>
                    <WidgetComponent />
                  </SortableWidget>
                );
              })}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}
