export interface Appointment {
  id?: string;
  name: string;
  phone: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
  message?: string;
}

export interface DepartmentOption {
  value: string;
  label: string;
}

export interface DoctorOption {
  value: string;
  label: string;
}
