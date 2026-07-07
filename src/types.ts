export interface Specialty {
  id: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  symptoms: string[];
  approaches: string[];
  iconName: string;
  category?: 'medica' | 'patologia';
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  specialists: string[];
  benefits: string[];
  intensity: 'Baja' | 'Media' | 'Alta';
  iconName: string;
  category: 'servicio' | 'procedimiento';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string; // 'Paciente', 'Familiar', etc.
  relation: string; // 'Hijo de paciente', 'Paciente con ACV', etc.
  rating: number;
  text: string;
  date: string;
  avatarSeed: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    score: Record<string, number>; // ID de disciplina -> peso
  }[];
}

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  specialtyId: string;
  serviceId: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'Confirmada' | 'Pendiente';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
}
