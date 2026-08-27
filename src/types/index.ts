export interface User {
  id: number;
  username: string;
  email: string | null;
  full_name: string | null;
  grade: string;
  streak_days: number;
  points: number;
  avatar: string | null;
  language: string;
  is_superuser: boolean;
  is_staff: boolean;
  created_at: string;
  subjects_count?: number;
  homeworks_count?: number;
}

export interface AdminSubject {
  id_slug: string;
  name: string;
  teacher: string;
  room: string;
  color: string;
  gradient_start: string;
  gradient_end: string;
  icon: string;
  progress: number;
  creator_username: string;
  creator_id: number | null;
  created_at: string;
  lessons_count: number;
  homeworks_count: number;
}

export interface DashboardStats {
  total_users: number;
  total_subjects: number;
  total_lessons: number;
  total_homeworks: number;
  completed_homeworks: number;
  staff_count: number;
  superuser_count: number;
  recent_users: User[];
}

export interface ActivityLog {
  type: 'subject_created' | 'homework_created' | 'user_registered';
  title: string;
  user: string;
  time: string;
  detail: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface AuthResponse {
  message: string;
  tokens: AuthTokens;
  user: User;
}
