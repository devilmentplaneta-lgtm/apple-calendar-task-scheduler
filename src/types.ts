export interface Task {
  id: string;
  title: string;
  description?: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time?: string; // HH:MM format
  category: string;
  completed: boolean;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work', name: '仕事', color: '#007AFF' },
  { id: 'personal', name: '個人', color: '#34C759' },
  { id: 'meeting', name: 'ミーティング', color: '#FF9500' },
  { id: 'urgent', name: '重要', color: '#FF3B30' },
];
