import React from 'react';
import { DashboardStats, ActivityLog, User } from '../types';
import { StatCard } from '../components/StatCard';
import { Users, BookOpen, CheckSquare, ShieldCheck, Activity, Plus, ArrowRight, Clock, Award, Crown, Sparkles } from 'lucide-react';

interface OverviewViewProps {
  stats: DashboardStats | null;
  activities: ActivityLog[];
  onOpenAddSubject: () => void;
  onSelectUser: (user: User) => void;
  onNavigateTab: (tab: 'users' | 'subjects' | 'activity') => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  stats,
  activities,
  onOpenAddSubject,
  onSelectUser,
  onNavigateTab,
}) => {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-100 via-slate-50 to-orange-100 dark:from-purple-900/40 dark:via-slate-900 dark:to-orange-900/30 border border-purple-200 dark:border-purple-500/20 relative overflow-hidden shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all duration-300">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-600/10 dark:bg-purple-500/20 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" /> StudyMate Admin Control Center
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Xush Kelibsiz, <span className="bg-gradient-to-r from-purple-600 to-orange-600 dark:from-purple-400 dark:to-orange-400 bg-clip-text text-transparent">Superuser!</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm mt-2 leading-relaxed">
            Tizimdagi barcha adminlar, moderatorlar, yaratilgan fanlar va talabalar faoliyatini real-vaqt rejimida tekshirishingiz va boshqarishingiz mumkin.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10 shrink-0">
          <button onClick={onOpenAddSubject} className="btn-primary">
            <Plus className="w-4 h-4" /> Yangi Global Fan
          </button>
          <button onClick={() => onNavigateTab('users')} className="btn-secondary">
            Foydalanuvchilar <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Foydalanuvchilar"
          value={stats?.total_users ?? 0}
          subtitle={`Admin/Superuser: ${stats?.superuser_count ?? 0}`}
          icon={Users}
          iconBgColor="bg-purple-500/10 border-purple-500/20"
          iconTextColor="text-purple-600 dark:text-purple-400"
          trend="+100% faol"
        />

        <StatCard
          title="Yaratilgan Fanlar"
          value={stats?.total_subjects ?? 0}
          subtitle={`Darslar soni: ${stats?.total_lessons ?? 0}`}
          icon={BookOpen}
          iconBgColor="bg-orange-500/10 border-orange-500/20"
          iconTextColor="text-orange-600 dark:text-orange-400"
          trend="Barchasi aktiv"
        />

        <StatCard
          title="Topshiriq va Vazifalar"
          value={stats?.total_homeworks ?? 0}
          subtitle={`Bajarilgan: ${stats?.completed_homeworks ?? 0}`}
          icon={CheckSquare}
          iconBgColor="bg-emerald-500/10 border-emerald-500/20"
          iconTextColor="text-emerald-600 dark:text-emerald-400"
          trend={`${stats?.total_homeworks ? Math.round(((stats?.completed_homeworks ?? 0) / stats.total_homeworks) * 100) : 0}% samadorlik`}
        />

        <StatCard
          title="Moderatorlar"
          value={(stats?.staff_count ?? 0) + (stats?.superuser_count ?? 0)}
          subtitle="Tizim nazoratchilari"
          icon={ShieldCheck}
          iconBgColor="bg-blue-500/10 border-blue-500/20"
          iconTextColor="text-blue-600 dark:text-blue-400"
          trend="To'liq ruxsat"
        />
      </div>

      {/* Main Grid: Recent Users Table & Live Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Users Widget (2 Cols) */}
        <div className="lg:col-span-2 glass-card p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 transition-all duration-300">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-white/10">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" /> Oxirgi Ro'yxatdan O'tgan Foydalanuvchilar
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Yangi o'quvchilar va ularning natijalari</p>
            </div>
            <button
              onClick={() => onNavigateTab('users')}
              className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-500 font-semibold flex items-center gap-1"
            >
              Barchasi <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Foydalanuvchi</th>
                  <th>Sinf</th>
                  <th>Streak</th>
                  <th>Ballar</th>
                  <th>Maqomi</th>
                  <th>Amallar</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recent_users?.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="font-semibold text-slate-900 dark:text-white">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-xs text-purple-700 dark:text-purple-300 font-bold">
                          {u.full_name ? u.full_name[0].toUpperCase() : u.username[0].toUpperCase()}
                        </div>
                        <div>
                          <div>{u.full_name || u.username}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal">@{u.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-slate-700 dark:text-slate-300">{u.grade}</td>
                    <td className="text-orange-600 dark:text-orange-400 font-semibold">{u.streak_days} kun</td>
                    <td className="text-amber-600 dark:text-amber-400 font-bold">
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" /> {u.points}
                      </span>
                    </td>
                    <td>
                      {u.is_superuser ? (
                        <span className="badge-superuser"><Crown className="w-3 h-3" /> Admin</span>
                      ) : u.is_staff ? (
                        <span className="badge-staff">Moder</span>
                      ) : (
                        <span className="badge-user">Talaba</span>
                      )}
                    </td>
                    <td>
                      <button
                        onClick={() => onSelectUser(u)}
                        className="btn-secondary text-xs py-1 px-3"
                      >
                        Boshqarish
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Activity Feed (1 Col) */}
        <div className="glass-card p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 transition-all duration-300">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200 dark:border-white/10">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Faoliyat Streami</span>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse"></span>
                  LIVE
                </span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Real-vaqt rejimida avto-sinxronizatsiya</p>
            </div>
            <button
              onClick={() => onNavigateTab('activity')}
              className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-500 font-semibold flex items-center gap-1"
            >
              Barchasi <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {activities.slice(0, 6).map((log, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 flex items-start gap-3 text-xs transition-colors">
                <div className="p-2 rounded-lg bg-purple-600/10 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">{log.title}</div>
                  <div className="text-slate-500 dark:text-slate-400 mt-0.5">Foydalanuvchi: <span className="text-purple-600 dark:text-purple-300 font-semibold">@{log.user}</span></div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">{new Date(log.time).toLocaleTimeString('uz-UZ')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
