import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Shield, LogOut, Sparkles, User as UserIcon, Search, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ searchQuery, setSearchQuery }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-20 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10 px-8 flex items-center justify-between sticky top-0 z-30 transition-colors duration-300">
      {/* Brand Logo & Superuser Tag */}
      <div className="flex items-center gap-4">
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#8B5CF6] to-[#F97316] flex items-center justify-center shadow-lg shadow-purple-500/20">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white font-['Plus_Jakarta_Sans']">
              StudyMate <span className="bg-gradient-to-r from-[#8B5CF6] to-[#F97316] bg-clip-text text-transparent">Admin</span>
            </h1>
            {user?.is_superuser ? (
              <span className="badge-superuser">
                <Sparkles className="w-3 h-3" /> Superuser Portal
              </span>
            ) : (
              <span className="badge-staff">Moderator</span>
            )}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Tizim nazorati va monitoring boshqaruv paneli</p>
        </div>
      </div>

      {/* Quick Search */}
      <div className="relative w-80 hidden md:block flex items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
        <input
          type="text"
          placeholder="Foydalanuvchilar yoki fanlarni qidirish..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-10 text-sm py-2.5 rounded-xl"
        />
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? "Yorug' rejimga o'tish (Light Mode)" : "Qorong'u rejimga o'tish (Dark Mode)"}
          className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-white hover:border-purple-500/40 transition-all shadow-sm"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-amber-400 animate-fade-in" />
          ) : (
            <Moon className="w-5 h-5 text-purple-600 animate-fade-in" />
          )}
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-white/10">
          <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-600 dark:text-purple-300 font-bold">
            {user?.full_name ? user.full_name[0].toUpperCase() : (user?.username?.[0]?.toUpperCase() || 'A')}
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">
              {user?.full_name || user?.username}
            </div>
            <div className="text-xs text-purple-600 dark:text-purple-400 font-medium">
              {user?.is_superuser ? 'Bosh Admin (Superuser)' : 'Moderator'}
            </div>
          </div>

          <button
            onClick={logout}
            title="Tizimdan chiqish"
            className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 hover:border-rose-500/40 transition-all ml-2"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
