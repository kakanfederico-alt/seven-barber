export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
  image?: string;
}

export interface Appointment {
  id: string;
  userId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  status: 'scheduled' | 'cancelled' | 'completed';
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface DayStats {
  name: string;
  busyLevel: number; // 0-100
}