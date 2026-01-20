"use client";

interface ScoreRingProps {
  score: number;
  maxScore?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export default function ScoreRing({
  score,
  maxScore = 100,
  size = 120,
  strokeWidth = 8,
  color = "#00d4aa",
}: ScoreRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / maxScore) * circumference;

  const getStatusColor = () => {
    if (score >= 80) return "#00d4aa";
    if (score >= 60) return "#f39c12";
    return "#e74c3c";
  };

  const statusColor = color || getStatusColor();

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="var(--card-border)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={statusColor}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
          style={{
            filter: `drop-shadow(0 0 8px ${statusColor}40)`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className="text-3xl font-bold"
          style={{ fontFamily: "var(--font-jetbrains-mono)", color: statusColor }}
        >
          {score}
        </span>
        <span className="text-xs text-[var(--text-muted)]">/ {maxScore}</span>
      </div>
    </div>
  );
}
