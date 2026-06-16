import StatBadge from "./StatBadge";

interface StatRowProps {
  yield: number;
  winRate: number;
  totalPicks: number;
  unitsWon: number;
  streak: number;
  size?: "sm" | "md" | "lg";
}

export default function StatRow({
  yield: yieldVal,
  winRate,
  totalPicks,
  unitsWon,
  streak,
  size = "md",
}: StatRowProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <StatBadge
        label="Yield"
        value={yieldVal}
        type="yield"
        suffix="%"
        size={size}
      />
      <StatBadge
        label="Win rate"
        value={winRate}
        type="winrate"
        suffix="%"
        size={size}
      />
      <StatBadge
        label="Unidades"
        value={unitsWon}
        type="units"
        suffix="u"
        size={size}
      />
      <StatBadge label="Picks" value={totalPicks} type="picks" size={size} />
      <StatBadge label="Racha" value={streak} type="streak" size={size} />
    </div>
  );
}
