import { Service, TimeSlot, User, Appointment, DayStats } from '../types';

// Mock Data
const MOCK_SERVICES: Service[] = [
  {
    id: '1',
    name: 'Corte Urbano',
    durationMinutes: 45,
    price: 35,
    description: 'Corte de precisión con tijeras y máquina, acabado con producto de peinado.',
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: '2',
    name: 'Degradado + Barba',
    durationMinutes: 60,
    price: 50,
    description: 'Degradado de piel impecable combinado con un arreglo de barba con toalla caliente.',
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: '3',
    name: 'El Ejecutivo',
    durationMinutes: 75,
    price: 70,
    description: 'Servicio completo: Corte, lavado, arreglo de barba y tratamiento facial mascarilla negra.',
    image: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: '4',
    name: 'Rapado',
    durationMinutes: 30,
    price: 25,
    description: 'Corte a máquina de un solo grado. Limpio, nítido y simple.',
    image: 'https://picsum.photos/400/300?random=4'
  }
];

const MOCK_USER: User = {
  id: 'user_123',
  name: 'Alex Urban',
  email: 'alex@example.com',
  avatarUrl: 'https://picsum.photos/100/100?random=50'
};

// Simulating API Delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchServices = async (): Promise<Service[]> => {
  await delay(800);
  return MOCK_SERVICES;
};

export const loginUser = async (email: string): Promise<User> => {
  await delay(1000);
  // In a real app, Supabase Auth handles this
  return { ...MOCK_USER, email };
};

export const fetchAvailableSlots = async (date: string): Promise<TimeSlot[]> => {
  await delay(600);
  // Generate some random slots
  const times = ['10:00', '11:00', '12:00', '13:00', '14:30', '15:30', '16:30', '18:00'];
  return times.map(time => ({
    time,
    available: Math.random() > 0.3 // 70% chance available
  }));
};

export const createAppointment = async (appointment: Omit<Appointment, 'id' | 'status'>): Promise<Appointment> => {
  await delay(1200);
  return {
    ...appointment,
    id: Math.random().toString(36).substring(7),
    status: 'scheduled'
  };
};

export const getBusyStats = async (): Promise<DayStats[]> => {
  // Data for Recharts
  return [
    { name: 'Lun', busyLevel: 40 },
    { name: 'Mar', busyLevel: 55 },
    { name: 'Mié', busyLevel: 70 },
    { name: 'Jue', busyLevel: 85 },
    { name: 'Vie', busyLevel: 95 },
    { name: 'Sáb', busyLevel: 100 },
    { name: 'Dom', busyLevel: 20 },
  ];
}