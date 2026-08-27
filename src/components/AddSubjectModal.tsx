import React, { useState } from 'react';
import { X, BookOpen, Plus, Sparkles } from 'lucide-react';
import { createAdminSubject } from '../services/api';

interface AddSubjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AddSubjectModal: React.FC<AddSubjectModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [name, setName] = useState('');
  const [teacher, setTeacher] = useState('');
  const [room, setRoom] = useState('');
  const [color, setColor] = useState('#8B5CF6');
  const [gradientStart, setGradientStart] = useState('#8B5CF6');
  const [gradientEnd, setGradientEnd] = useState('#6D28D9');
  const [icon, setIcon] = useState('book-outline');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Fan nomi kiritilishi shart');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await createAdminSubject({
        name,
        teacher,
        room,
        color,
        gradientStart,
        gradientEnd,
        icon,
      });
      onSuccess();
      onClose();
    } catch (err: any) {
      setError(err.message || 'Fanni saqlashda xatolik yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  const presetColors = [
    { start: '#8B5CF6', end: '#6D28D9', name: 'Siyohrang' },
    { start: '#F97316', end: '#EA580C', name: 'Olovrang' },
    { start: '#10B981', end: '#047857', name: 'Yashil' },
    { start: '#3B82F6', end: '#1D4ED8', name: 'Moviy' },
    { start: '#EC4899', end: '#BE185D', name: 'Pushti' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="glass-card w-full max-w-lg p-6 bg-white dark:bg-[#151C2C] border-slate-200 dark:border-white/10 rounded-2xl relative shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                Yangi Fan Qo'shish <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tizim bo'yicha global fan yaratish</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Fan Nomi *</label>
            <input
              type="text"
              required
              placeholder="Masalan: Fizika, Matematika..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-field"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">O'qituvchi Nomi</label>
              <input
                type="text"
                placeholder="O'qituvchi ism-sharifi"
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Xona №</label>
              <input
                type="text"
                placeholder="Masalan: 304-xona"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">Dizayn Rang Menyusi</label>
            <div className="grid grid-cols-5 gap-2">
              {presetColors.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setColor(item.start);
                    setGradientStart(item.start);
                    setGradientEnd(item.end);
                  }}
                  className={`h-10 rounded-xl flex items-center justify-center transition-all ${
                    color === item.start ? 'ring-2 ring-purple-500 dark:ring-white scale-105 shadow-lg' : 'opacity-80 hover:opacity-100'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${item.start}, ${item.end})` }}
                  title={item.name}
                />
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-white/10">
            <button type="button" onClick={onClose} className="btn-secondary">
              Bekor Qilish
            </button>
            <button type="submit" disabled={loading} className="btn-primary">
              <Plus className="w-4 h-4" /> {loading ? "Yaratilmoqda..." : "Fanni Yaratish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
