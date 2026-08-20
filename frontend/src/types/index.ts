export interface User {
  id: number | string;
  email: string;
  first_name: string;
  last_name: string;
  avatar_url?: string | null;
  bio?: string | null;
  job_title?: string | null;
  company?: string | null;
  location?: string | null;
  website?: string | null;
  date_joined?: string;
}

export interface AuthResponse {
  access: string;
  refresh?: string;
  user: User;
}

export interface DashboardStat {
  key: string;
  label: string;
  value: string;
  change: number;
  icon?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'created' | 'updated' | 'completed' | 'deleted';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'completed';
  progress: number;
  members: number;
  updated_at: string;
}
