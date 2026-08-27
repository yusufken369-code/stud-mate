import React from 'react';
import { LayoutDashboard, Users, BookOpen, Activity, ChevronRight, Sparkles } from 'lucide-react';

interface SidebarProps {
  activeTab: 'overview' | 'users' | 'subjects' | 'activity';
  setActiveTab: (tab: 'overview' | 'users' | 'subjects' | 'activity') => void;
  userCount: number;
  subjectCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, userCount, subjectCount }) => {
  const menuItems = [
    {
      id: 'overview',
      label: 'Bosh Sahifa',
      icon: LayoutDashboard,
      badge: null,
      desc: 'Umumiy ko\'rsatkichlar'
    },
    {
      id: 'users',
      label: 'Foydalanuvchilar',
      icon: Users,
      badge: userCount > 0 ? `${userCount}` : null,
      desc: 'Admin va talabalar'
    },
    {
      id: 'subjects',
      label: 'Fanlar Nazorati',
      icon: BookOpen,
      badge: subjectCount > 0 ? `${subjectCount}` : null,
      desc: 'Tizim va foydalanuvchi fanlari'
    },
    {
      id: 'activity',
      label: 'Faoliyat Jurnali',
      icon: Activity,
      badge: 'Live',
      desc: 'Haqiqiy vaqtdagi harakatlar'
    },
  ];

  return (
    <aside className="w-72 bg-white dark:bg-[#0F172A] border-r border-slate-200 dark:border-white/10 p-6 flex flex-col justify-between shrink-0 hidden md:flex min-h-[calc(100vh-80px)] transition-all duration-300">
      <div className="space-y-6">
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-3">
          Asosiy Boshqaruv
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl transition-all duration-200 group text-left ${
                  isActive
                    ? 'bg-purple-100 dark:bg-gradient-to-r dark:from-purple-600/20 dark:to-purple-800/10 border border-purple-300 dark:border-purple-500/30 text-purple-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`p-2.5 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:text-purple-600 dark:group-hover:text-white group-hover:bg-slate-200 dark:group-hover:bg-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm leading-tight text-slate-900 dark:text-white">{item.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5">{item.desc}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {item.badge && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        item.badge === 'Live'
                          ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                          : isActive
                          ? 'bg-purple-200 dark:bg-purple-500/30 text-purple-800 dark:text-purple-200'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-purple-600 dark:text-purple-400 translate-x-0.5' : 'text-slate-400 dark:text-slate-600 opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Superuser Banner Widget */}
      <div className="p-4 rounded-2xl bg-purple-50 dark:bg-gradient-to-br dark:from-purple-900/30 dark:to-orange-900/20 border border-purple-200 dark:border-purple-500/20 text-center relative overflow-hidden transition-all duration-300">
        <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full bg-purple-500/10 blur-xl"></div>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-orange-500 flex items-center justify-center mx-auto mb-2 text-white shadow-md">
          <Sparkles className="w-5 h-5" />
        </div>
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Superuser Mode Active</h4>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Barcha foydalanuvchilar, fanlar va tizim harakatlarini nazorat qilishingiz mumkin.
        </p>
      </div>
    </aside>
  );
};
