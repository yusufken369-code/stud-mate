import React, { useState } from 'react';
import { User } from '../types';
import { Users, Search, Shield, Crown, Award, BookOpen, Trash2, UserCheck, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface UsersViewProps {
  users: User[];
  onSelectUser: (user: User) => void;
  onRefresh: () => void;
}

export const UsersView: React.FC<UsersViewProps> = ({ users, onSelectUser, onRefresh }) => {
  const { user: currentUser } = useAuth();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'superuser' | 'staff' | 'student'>('all');

  const filteredUsers = users.filter((u) => {
    const matchSearch =
      (u.username && u.username.toLowerCase().includes(search.toLowerCase())) ||
      (u.full_name && u.full_name.toLowerCase().includes(search.toLowerCase())) ||
      (u.email && u.email.toLowerCase().includes(search.toLowerCase()));

    if (!matchSearch) return false;

    if (roleFilter === 'superuser') return u.is_superuser;
    if (roleFilter === 'staff') return u.is_staff && !u.is_superuser;
    if (roleFilter === 'student') return !u.is_staff && !u.is_superuser;

    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <Users className="w-7 h-7 text-purple-600 dark:text-purple-400" /> Foydalanuvchilar Monitoringi
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Barcha ro'yxatdan o'tgan foydalanuvchilar, admin va moderatorlarni boshqarish
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="badge-superuser px-3 py-1 text-xs">
            Jami: {users.length} ta foydalanuvchi
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-300">
        <div className="relative w-full md:w-96 flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
          <input
            type="text"
            placeholder="Ism, foydalanuvchi nomi yoki email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 py-2.5 text-sm"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <button
            onClick={() => setRoleFilter('all')}
            className={`btn-secondary text-xs py-2 px-4 ${roleFilter === 'all' ? 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-600/30 dark:text-white dark:border-purple-500/50 font-bold' : ''}`}
          >
            Barchasi ({users.length})
          </button>
          <button
            onClick={() => setRoleFilter('superuser')}
            className={`btn-secondary text-xs py-2 px-4 ${roleFilter === 'superuser' ? 'bg-orange-100 text-orange-900 border-orange-300 dark:bg-orange-600/30 dark:text-white dark:border-orange-500/50 font-bold' : ''}`}
          >
            Superuser ({users.filter(u => u.is_superuser).length})
          </button>
          <button
            onClick={() => setRoleFilter('staff')}
            className={`btn-secondary text-xs py-2 px-4 ${roleFilter === 'staff' ? 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-600/30 dark:text-white dark:border-purple-500/50 font-bold' : ''}`}
          >
            Moderatorlar ({users.filter(u => u.is_staff && !u.is_superuser).length})
          </button>
          <button
            onClick={() => setRoleFilter('student')}
            className={`btn-secondary text-xs py-2 px-4 ${roleFilter === 'student' ? 'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-700/50 dark:text-white dark:border-slate-500/50 font-bold' : ''}`}
          >
            Talabalar ({users.filter(u => !u.is_staff && !u.is_superuser).length})
          </button>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-card bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300">
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Foydalanuvchi</th>
                <th>Email</th>
                <th>Sinf</th>
                <th>Fanlar</th>
                <th>Streak / Ballar</th>
                <th>Maqomi</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-500 dark:text-slate-400">
                    Foydalanuvchilar topilmadi
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="text-slate-500 dark:text-slate-400 text-xs font-mono">#{u.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-sm font-bold text-purple-700 dark:text-purple-300">
                          {u.full_name ? u.full_name[0].toUpperCase() : u.username[0].toUpperCase()}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{u.full_name || u.username}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">@{u.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-slate-600 dark:text-slate-300 text-xs font-mono">{u.email || '—'}</td>
                    <td className="text-slate-700 dark:text-slate-300 text-xs">{u.grade}</td>
                    <td className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> {u.subjects_count ?? 0} ta
                      </span>
                    </td>
                    <td>
                      <div className="text-xs space-y-0.5">
                        <div className="text-orange-600 dark:text-orange-400 font-semibold flex items-center gap-1">
                          <Flame className="w-3.5 h-3.5" /> {u.streak_days} kun
                        </div>
                        <div className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1">
                          <Award className="w-3.5 h-3.5" /> {u.points} ball
                        </div>
                      </div>
                    </td>
                    <td>
                      {u.is_superuser ? (
                        <span className="badge-superuser"><Crown className="w-3 h-3" /> Superuser</span>
                      ) : u.is_staff ? (
                        <span className="badge-staff"><Shield className="w-3 h-3" /> Moderator</span>
                      ) : (
                        <span className="badge-user">Talaba</span>
                      )}
                    </td>
                    <td>
                      <button
                        onClick={() => onSelectUser(u)}
                        className="btn-primary text-xs py-1.5 px-3"
                      >
                        Boshqarish
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
