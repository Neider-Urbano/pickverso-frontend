"use client";

interface StatBadgeProps {
  label: string;
  value: string | number;
  type?:
    | "yield"
    | "winrate"
    | "streak"
    | "picks"
    | "units"
    | "money"
    | "neutral";
  size?: "sm" | "md" | "lg";
  suffix?: string;
}

function getValueColor(
  type: StatBadgeProps["type"],
  value: string | number,
): string {
  if (type === "neutral" || type === "picks") return "text-text";

  const num = typeof value === "string" ? parseFloat(value) : value;

  if (type === "streak") {
    if (num > 0) return "text-accent"; // racha ganadora
    if (num < 0) return "text-danger"; // racha perdedora
    return "text-text-muted";
  }

  // yield, winrate, units
  if (
    type === "yield" ||
    type === "winrate" ||
    type === "units" ||
    type === "money"
  ) {
    if (num > 0) return "text-accent";
    if (num < 0) return "text-danger";
    return "text-text-muted";
  }

  return "text-text";
}

function formatValue(
  type: StatBadgeProps["type"],
  value: string | number,
  suffix?: string,
): string {
  const num = typeof value === "string" ? parseFloat(value) : value;

  if (type === "streak") {
    const abs = Math.abs(num);
    if (num > 0) return `+${abs} ✓`;
    if (num < 0) return `${abs} ✗`;
    return "—";
  }

  if (
    type === "yield" ||
    type === "winrate" ||
    type === "units" ||
    type === "money"
  ) {
    const prefix = num > 0 ? "+" : "";
    return `${prefix}${num.toFixed(1)}${suffix ?? ""}`;
  }

  if (type === "picks") {
    return `${num}${suffix ?? ""}`;
  }

  return `${value}${suffix ?? ""}`;
}

const sizeStyles = {
  sm: {
    wrap: "px-2.5 py-1.5 gap-1",
    label: "text-[10px]",
    value: "text-sm font-bold",
  },
  md: {
    wrap: "px-3 py-2 gap-1",
    label: "text-xs",
    value: "text-base font-bold",
  },
  lg: {
    wrap: "px-4 py-3 gap-1.5",
    label: "text-xs",
    value: "text-2xl font-bold",
  },
};

export default function StatBadge({
  label,
  value,
  type = "neutral",
  size = "md",
  suffix,
}: StatBadgeProps) {
  const color = getValueColor(type, value);
  const formatted = formatValue(type, value, suffix);
  const { wrap, label: labelStyle, value: valueStyle } = sizeStyles[size];

  return (
    <div
      className={`flex flex-col ${wrap} rounded-card bg-bg-card border border-border`}
    >
      <span
        className={`${labelStyle} text-text-muted uppercase tracking-wider font-medium`}
      >
        {label}
      </span>
      <span className={`${valueStyle} ${color} tabular`}>{formatted}</span>
    </div>
  );
}
