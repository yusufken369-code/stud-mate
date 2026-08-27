import React, { useState } from 'react';
import { AdminSubject } from '../types';
import { BookOpen, Search, Plus, Trash2, User, Layers, CheckSquare, Sparkles, Loader2 } from 'lucide-react';
import { deleteAdminSubject } from '../services/api';

interface SubjectsViewProps {
  subjects: AdminSubject[];
  onOpenAddSubject: () => void;
  onRefresh: () => void;
}

export const SubjectsView: React.FC<SubjectsViewProps> = ({ subjects, onOpenAddSubject, onRefresh }) => {
  const [search, setSearch] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);

  const filteredSubjects = subjects.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.creator_username.toLowerCase().includes(search.toLowerCase()) ||
    (s.teacher && s.teacher.toLowerCase().includes(search.toLowerCase()))
  );

  const handleDelete = async (idSlug: string) => {
    setDeletingId(idSlug);
    try {
      await deleteAdminSubject(idSlug);
      setConfirmingDeleteId(null);
      onRefresh();
    } catch (err: any) {
      alert(err.message || 'Fanni o\'chirishda xatolik');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-3">
            <BookOpen className="w-7 h-7 text-orange-600 dark:text-orange-400" /> Fanlar va Kontent Nazorati
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Foydalanuvchilar va superuserlar yaratgan barcha fanlarni audit qilish
          </p>
        </div>

        <button onClick={onOpenAddSubject} className="btn-primary">
          <Plus className="w-4 h-4" /> Yangi Global Fan
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-card p-4 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 flex items-center justify-between transition-all duration-300">
        <div className="relative w-full max-w-md flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
          <input
            type="text"
            placeholder="Fan nomi, muallifi yoki o'qituvchi bo'yicha..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10 py-2.5 text-sm"
          />
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium hidden sm:block">
          Jami: <span className="text-slate-900 dark:text-white font-bold">{subjects.length} ta fan</span>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSubjects.length === 0 ? (
          <div className="col-span-full glass-card p-12 text-center text-slate-500 dark:text-slate-400">
            Fanlar topilmadi
          </div>
        ) : (
          filteredSubjects.map((s) => (
            <div
              key={s.id_slug}
              className="glass-card p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 relative overflow-hidden group hover:border-purple-500/40 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-md"
            >
              {/* Top Accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5"
                style={{ background: `linear-gradient(90deg, ${s.gradient_start || '#8B5CF6'}, ${s.gradient_end || '#6D28D9'})` }}
              />

              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0"
                      style={{ background: `linear-gradient(135deg, ${s.gradient_start || '#8B5CF6'}, ${s.gradient_end || '#6D28D9'})` }}
                    >
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-tight group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors">
                        {s.name}
                      </h3>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                        <User className="w-3 h-3 text-purple-600 dark:text-purple-400" /> Muallif: <span className="text-purple-600 dark:text-purple-300 font-semibold">@{s.creator_username}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    disabled={deletingId === s.id_slug}
                    onClick={() => setConfirmingDeleteId(confirmingDeleteId === s.id_slug ? null : s.id_slug)}
                    title="Fanni o'chirish"
                    className={`p-2 rounded-xl border transition-all ${
                      confirmingDeleteId === s.id_slug
                        ? 'bg-rose-500 text-white border-rose-600 shadow-md'
                        : 'bg-rose-500/10 text-rose-500 dark:text-rose-400 hover:bg-rose-500/20 border-rose-500/20 opacity-80 group-hover:opacity-100'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Confirm Delete Banner */}
                {confirmingDeleteId === s.id_slug && (
                  <div className="mt-4 p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 space-y-2.5 animate-fade-in text-xs">
                    <p className="font-semibold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                      <Trash2 className="w-4 h-4 text-rose-500 shrink-0" />
                      "{s.name}" fanni va barcha darslarini o'chirasizmi?
                    </p>
                    <div className="flex gap-2">
                      <button
                        disabled={deletingId === s.id_slug}
                        onClick={() => handleDelete(s.id_slug)}
                        className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-all shadow flex items-center justify-center gap-1"
                      >
                        {deletingId === s.id_slug ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>O'chirilmoqda...</span>
                          </>
                        ) : (
                          <>
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>O'chirish</span>
                          </>
                        )}
                      </button>
                      <button
                        disabled={deletingId === s.id_slug}
                        onClick={() => setConfirmingDeleteId(null)}
                        className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-all"
                      >
                        Bekor qilish
                      </button>
                    </div>
                  </div>
                )}

                {/* Sub details */}
                <div className="mt-5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-white/5 space-y-2 text-xs transition-colors">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">O'qituvchi:</span>
                    <span className="text-slate-900 dark:text-slate-200 font-medium">{s.teacher || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Xona:</span>
                    <span className="text-slate-900 dark:text-slate-200 font-medium">{s.room || '—'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Darslar soni:</span>
                    <span className="text-purple-600 dark:text-purple-300 font-bold flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" /> {s.lessons_count} ta dars
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-5 pt-3 border-t border-slate-200 dark:border-white/10">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500 dark:text-slate-400">O'zlashtirish ko'rsatkichi:</span>
                  <span className="text-amber-600 dark:text-amber-400 font-bold">{s.progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${s.progress}%`,
                      background: `linear-gradient(90deg, ${s.gradient_start || '#8B5CF6'}, ${s.gradient_end || '#6D28D9'})`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
