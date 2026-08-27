import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { X, Shield, Award, BookOpen, CheckSquare, Trash2, UserCheck, Crown, Flame, Loader2, CheckCircle2 } from 'lucide-react';
import { toggleUserRole, deleteUser } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface UserDetailModalProps {
  user: User | null;
  onClose: () => void;
  onRefresh: () => void;
}

export const UserDetailModal: React.FC<UserDetailModalProps> = ({ user: selectedUser, onClose, onRefresh }) => {
  const { user: currentUser } = useAuth();
  const [localUser, setLocalUser] = useState<User | null>(selectedUser);
  const [loadingRole, setLoadingRole] = useState<'staff' | 'superuser' | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [actionMsg, setActionMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setLocalUser(selectedUser);
    setActionMsg('');
    setErrorMsg('');
    setShowDeleteConfirm(false);
  }, [selectedUser]);

  if (!localUser) return null;

  const handleToggleRole = async (role: 'staff' | 'superuser') => {
    setLoadingRole(role);
    setErrorMsg('');
    setActionMsg('');
    try {
      const res = await toggleUserRole(localUser.id, role);
      setActionMsg(res.message);
      
      // Real-time local state update for instant visual response
      setLocalUser((prev) =>
        prev
          ? {
              ...prev,
              is_staff: res.is_staff,
              is_superuser: res.is_superuser,
            }
          : null
      );

      onRefresh();
    } catch (err: any) {
      setErrorMsg(err.message || 'Xatolik yuz berdi');
    } finally {
      setLoadingRole(null);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setErrorMsg('');
    try {
      await deleteUser(localUser.id);
      onRefresh();
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'O\'chirishda xatolik');
      setDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-md p-4 animate-fade-in">
      <div className="glass-card w-full max-w-lg p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 rounded-3xl relative shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/30 to-orange-500/30 border border-purple-500/40 flex items-center justify-center text-xl font-bold text-purple-700 dark:text-white shadow-lg">
              {localUser.full_name ? localUser.full_name[0].toUpperCase() : localUser.username[0].toUpperCase()}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                {localUser.full_name || localUser.username}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">@{localUser.username} • {localUser.email || 'Email biriktirilmagan'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {actionMsg && (
          <div className="mt-4 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>{actionMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mt-4 p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-800 dark:text-rose-300 text-xs font-semibold animate-fade-in">
            {errorMsg}
          </div>
        )}

        <div className="space-y-4 mt-5">
          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/5 text-center transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" /> Fanlar
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{localUser.subjects_count ?? 0}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/5 text-center transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" /> Vazifalar
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{localUser.homeworks_count ?? 0}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-white/5 text-center transition-colors">
              <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Streak
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{localUser.streak_days} kun</div>
            </div>
          </div>

          {/* Detailed Info */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 space-y-2.5 text-sm transition-colors">
            <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-white/5">
              <span className="text-slate-500 dark:text-slate-400 text-xs">Sinf / Bosqich:</span>
              <span className="text-slate-900 dark:text-white font-semibold text-xs">{localUser.grade}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-white/5">
              <span className="text-slate-500 dark:text-slate-400 text-xs">Jamg'arilgan Ballar:</span>
              <span className="text-amber-600 dark:text-amber-400 font-bold text-xs flex items-center gap-1">
                <Award className="w-4 h-4" /> {localUser.points} ball
              </span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-slate-200 dark:border-white/5">
              <span className="text-slate-500 dark:text-slate-400 text-xs">Ro'yxatdan o'tgan sana:</span>
              <span className="text-slate-700 dark:text-slate-300 text-xs">{new Date(localUser.created_at).toLocaleDateString('uz-UZ')}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-slate-500 dark:text-slate-400 text-xs">Tizimdagi Maqomi:</span>
              <div>
                {localUser.is_superuser ? (
                  <span className="badge-superuser"><Crown className="w-3 h-3" /> Superuser</span>
                ) : localUser.is_staff ? (
                  <span className="badge-staff"><Shield className="w-3 h-3" /> Moderator</span>
                ) : (
                  <span className="badge-user">Oddiy Talaba</span>
                )}
              </div>
            </div>
          </div>

          {/* Superuser & Admin Actions */}
          <div className="pt-3 border-t border-slate-200 dark:border-white/10 space-y-3">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Boshqaruv Ruxsatnomalari
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Toggle Moderator button */}
              <button
                disabled={loadingRole !== null || deleting}
                onClick={() => handleToggleRole('staff')}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                  localUser.is_staff
                    ? 'bg-purple-600/30 text-purple-900 dark:text-purple-200 border border-purple-500/50 hover:bg-purple-600/40'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10'
                }`}
              >
                {loadingRole === 'staff' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-purple-600 dark:text-purple-400" />
                    <span>Saqlanmoqda...</span>
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <span>{localUser.is_staff ? "Moderatorlikni O'chirish" : "Moderator Qilish"}</span>
                  </>
                )}
              </button>

              {/* Toggle Superuser button (Accessible by Superusers) */}
              <button
                disabled={loadingRole !== null || deleting}
                onClick={() => handleToggleRole('superuser')}
                className={`w-full py-3 px-4 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                  localUser.is_superuser
                    ? 'bg-orange-600/30 text-orange-900 dark:text-orange-200 border border-orange-500/50 hover:bg-orange-600/40'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10'
                }`}
              >
                {loadingRole === 'superuser' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-orange-600 dark:text-orange-400" />
                    <span>Saqlanmoqda...</span>
                  </>
                ) : (
                  <>
                    <Crown className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    <span>{localUser.is_superuser ? "Superuserni Bekor Qilish" : "Superuser Qilish"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Delete User Button with inline confirmation */}
            {localUser.id !== currentUser?.id && (
              showDeleteConfirm ? (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-3 animate-fade-in mt-2">
                  <p className="text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4 shrink-0 text-rose-500" />
                    Haqiqatan ham "{localUser.username}" foydalanuvchisini va uning barcha ma'lumotlarini o'chirmoqchimisiz?
                  </p>
                  <div className="flex gap-2">
                    <button
                      disabled={deleting}
                      onClick={handleDelete}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      {deleting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>O'chirilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Ha, O'chirilsin</span>
                        </>
                      )}
                    </button>
                    <button
                      disabled={deleting}
                      onClick={() => setShowDeleteConfirm(false)}
                      className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-all"
                    >
                      Bekor qilish
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  disabled={loadingRole !== null || deleting}
                  onClick={() => setShowDeleteConfirm(true)}
                  className="w-full btn-danger justify-center py-3 text-xs font-semibold shadow-md mt-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Foydalanuvchini Tizimdan O'chirish</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

