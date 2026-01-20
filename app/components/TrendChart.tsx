"use client";

import { LineChart, Line, ResponsiveContainer } from "recharts";

interface TrendChartProps {
  data: { value: number; time?: string }[];
  color?: string;
  height?: number;
}

export default function TrendChart({
  data,
  color = "#00d4aa",
  height = 40,
}: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          isAnimationActive={true}
          animationDuration={1000}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
