export type Page = 'home' | 'dashboard' | 'login' | 'signup' | 'notfound';

export interface Doctor {
  id: string;
  name: string;
  nameEn?: string;
  nameBn?: string;
  specialty: string;
  degree: string;
  experience?: string;
  location?: string;
  avatar: string;
  availableTime?: string;
  availableTimeEn?: string;
  availableTimeBn?: string;
  status: 'available' | 'on_break' | 'in_consultation';
}

export interface Appointment {
  id: string;
  patientName: string;
  patientInitials: string;
  doctorName: string;
  time: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Waiting';
  specialty?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  age?: number;
  gender?: string;
  bloodGroup?: string;
}
