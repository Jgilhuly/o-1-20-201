"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { ReactNode } from "react";

interface SortableWidgetProps {
  id: string;
  children: ReactNode;
  isEditMode: boolean;
}

export default function SortableWidget({ id, children, isEditMode }: SortableWidgetProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !isEditMode,
  });

  const baseTransform = CSS.Transform.toString(transform);
  const scaleTransform = isDragging ? `scale(0.95)` : "";
  const combinedTransform = [baseTransform, scaleTransform].filter(Boolean).join(" ");

  const style = {
    transform: combinedTransform || undefined,
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative ${isDragging ? "z-50" : ""}`}
    >
      {isEditMode && (
        <div
          {...attributes}
          {...listeners}
          className="absolute right-2 top-2 z-10 cursor-grab active:cursor-grabbing rounded p-1 hover:bg-[var(--card-01)] transition-colors"
          aria-label="Drag to reorder"
        >
          <GripVertical className="h-5 w-5 text-[var(--text-muted)]" />
        </div>
      )}
      {children}
    </div>
  );
}
