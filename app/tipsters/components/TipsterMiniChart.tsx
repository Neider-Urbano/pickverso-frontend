"use client";

const MOCK_DATA = [30, 28, 35, 32, 40, 38, 45, 42, 50, 48, 55, 60];

interface Props {
  color?: string;
}

export default function TipsterMiniChart({ color = "#00d4aa" }: Props) {
  const width = 280;
  const height = 60;
  const padding = 4;

  const min = Math.min(...MOCK_DATA);
  const max = Math.max(...MOCK_DATA);
  const range = max - min || 1;

  const points = MOCK_DATA.map((val, i) => {
    const x = padding + (i / (MOCK_DATA.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg
      width="100%"
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
