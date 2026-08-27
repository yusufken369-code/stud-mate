import React from 'react';
import { ActivityLog } from '../types';
import { Activity, Clock, User, BookOpen, CheckSquare, Sparkles } from 'lucide-react';

interface ActivityViewProps {
  activities: ActivityLog[];
}

export const ActivityView: React.FC<ActivityViewProps> = ({ activities }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
          <Activity className="w-7 h-7 text-emerald-600 dark:text-emerald-400" /> System Activity Audit Journal
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tizimda sodir bo'lgan barcha muhim hodisalar va harakatlar tarixi
        </p>
      </div>

      {/* Timeline Card */}
      <div className="glass-card p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 transition-all duration-300">
        <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 before:w-0.5 before:bg-slate-200 dark:before:bg-white/10">
          {activities.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400">
              Activity loglar topilmadi
            </div>
          ) : (
            activities.map((log, idx) => (
              <div key={idx} className="relative pl-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                {/* Timeline node icon */}
                <div className="absolute left-2.5 top-0.5 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 border-2 border-purple-500/50 flex items-center justify-center text-purple-600 dark:text-purple-400 shadow-md group-hover:scale-110 transition-transform">
                  {log.type === 'subject_created' ? (
                    <BookOpen className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  ) : log.type === 'homework_created' ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 w-full hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 dark:text-white text-base">{log.title}</h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {new Date(log.time).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })} • {new Date(log.time).toLocaleDateString('uz-UZ')}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <div>
                      Ijrochi: <span className="text-purple-600 dark:text-purple-300 font-semibold">@{log.user}</span>
                    </div>
                    <div>•</div>
                    <div className="text-slate-700 dark:text-slate-300">{log.detail}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
