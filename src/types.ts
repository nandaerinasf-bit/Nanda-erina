export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  schedule: string[];
  avatar: string;
  experience: string;
  alumnus: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  patientName: string;
  nik: string;
  date: string;
  timeSlot: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  queueNumber: string;
}

export interface ReviewSurvey {
  rating: number;
  comments: string;
  serviceType: string;
  patientName: string;
  phone: string;
}

export interface OnlineQueueTicket {
  ticketNumber: string;
  patientName: string;
  bpjsNumber?: string;
  poliName: string;
  date: string;
  sessions: string;
  estimatedTime: string;
}
