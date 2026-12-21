
import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: LucideIcon;
}

function MetricCard({
  title,
  value,
  unit,
  change,
  trend,
  icon: Icon,
}: MetricCardProps) {
  const TrendIcon =
    trend === "up"
      ? TrendingUp
      : trend === "down"
      ? TrendingDown
      : Minus;

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>

        <div className="p-2 rounded-lg bg-[#273449]">
          <Icon size={18} className="text-slate-400" />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mt-5">
        <h3 className="text-3xl font-semibold text-slate-200">
          {value}
        </h3>

        <span className="text-sm text-slate-500">
          {unit}
        </span>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <TrendIcon size={15} className="text-slate-400" />

        <span className="text-xs text-slate-400">
          {change}
        </span>

        <span className="text-xs text-slate-600">
          vs previous period
        </span>
      </div>

    </div>
  );
}

export default MetricCard;
