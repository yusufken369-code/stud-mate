import { AuthResponse, DashboardStats, User, AdminSubject, ActivityLog } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('studymate_admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  if (!response.ok) {
    const errorMsg = data.email?.[0] || data.non_field_errors?.[0] || data.detail || 'Kirishda xatolik yuz berdi';
    throw new Error(errorMsg);
  }

  return data;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const response = await fetch(`${API_BASE_URL}/admin/stats/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Statistikalarni yuklashda xatolik');
  }

  return data;
}

export async function getUsersList(): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/admin/users/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Foydalanuvchilarni yuklashda xatolik');
  }

  return data;
}

export async function toggleUserRole(userId: number, role: 'staff' | 'superuser'): Promise<{ message: string; is_staff: boolean; is_superuser: boolean }> {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/toggle_role/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ role }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Rolni o\'zgartirishda xatolik');
  }

  return data;
}

export async function deleteUser(userId: number): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  let data: any = {};
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (e) {}
  }

  if (!response.ok) {
    throw new Error(data.detail || 'Foydalanuvchini o\'chirishda xatolik');
  }

  return data;
}

export async function getAdminSubjects(): Promise<AdminSubject[]> {
  const response = await fetch(`${API_BASE_URL}/admin/subjects/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Fanlarni yuklashda xatolik');
  }

  return data;
}

export async function createAdminSubject(subjectData: {
  name: string;
  teacher?: string;
  room?: string;
  color?: string;
  gradientStart?: string;
  gradientEnd?: string;
  icon?: string;
}): Promise<{ message: string; id_slug: string }> {
  const response = await fetch(`${API_BASE_URL}/admin/subjects/`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(subjectData),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Fanni yaratishda xatolik');
  }

  return data;
}

export async function deleteAdminSubject(idSlug: string): Promise<{ message: string }> {
  const response = await fetch(`${API_BASE_URL}/admin/subjects/${idSlug}/`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });

  let data: any = {};
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (e) {}
  }

  if (!response.ok) {
    throw new Error(data.detail || 'Fanni o\'chirishda xatolik');
  }

  return data;
}

export async function getActivityLogs(): Promise<ActivityLog[]> {
  const response = await fetch(`${API_BASE_URL}/admin/activity/`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || 'Loglarni yuklashda xatolik');
  }

  return data;
}
