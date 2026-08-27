import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconBgColor?: string;
  iconTextColor?: string;
  trend?: string;
  isPositive?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = 'bg-purple-500/10 border-purple-500/20',
  iconTextColor = 'text-purple-400',
  trend,
  isPositive = true,
}) => {
  return (
    <div className="glass-card p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 relative overflow-hidden group hover:border-purple-500/40 transition-all duration-300 shadow-sm hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</span>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white mt-2 tracking-tight group-hover:scale-105 transition-transform origin-left">
            {value}
          </div>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
        </div>

        <div className={`p-3.5 rounded-2xl border ${iconBgColor} ${iconTextColor} shadow-lg transition-transform group-hover:rotate-6`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>

      {trend && (
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center gap-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${isPositive ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'}`}>
            {trend}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">oxirgi ko'rsatkichlar bo'yicha</span>
        </div>
      )}
    </div>
  );
};
