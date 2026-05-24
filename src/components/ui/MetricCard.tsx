import React from 'react';

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  color: 'indigo' | 'emerald' | 'amber' | 'rose';
}

const colorMap = {
  indigo: {
    bg: 'bg-indigo-500/10',
    icon: 'text-indigo-400',
    border: 'border-indigo-500/20',
    trend: 'text-indigo-400',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    icon: 'text-emerald-400',
    border: 'border-emerald-500/20',
    trend: 'text-emerald-400',
  },
  amber: {
    bg: 'bg-amber-500/10',
    icon: 'text-amber-400',
    border: 'border-amber-500/20',
    trend: 'text-amber-400',
  },
  rose: {
    bg: 'bg-rose-500/10',
    icon: 'text-rose-400',
    border: 'border-rose-500/20',
    trend: 'text-rose-400',
  },
};

export const MetricCard: React.FC<MetricCardProps> = ({
  title, value, icon, trend, trendUp, color,
}) => {
  const c = colorMap[color];
  return (
    <div
      className={`
        relative rounded-xl border ${c.border} bg-white/5 dark:bg-white/3
        backdrop-blur-sm p-5 flex flex-col gap-3
        hover:bg-white/8 transition-all duration-200 group
      `}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-400 tracking-wide">{title}</span>
        <div className={`${c.bg} ${c.icon} p-2 rounded-lg`}>{icon}</div>
      </div>

      <div className="text-3xl font-bold text-white tabular-nums">{value}</div>

      {trend && (
        <div className={`text-xs font-medium ${trendUp ? 'text-emerald-400' : 'text-rose-400'} flex items-center gap-1`}>
          <span>{trendUp ? '↑' : '↓'}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
};
