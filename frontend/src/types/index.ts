export interface User {
  userId: number;
  username: string;
  email: string;
  role: string;
  employeeId?: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  email: string;
  role: string;
  userId: number;
  employeeId?: number;
}

export interface Employee {
  id: number;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  salary?: number;
  position?: string;
  department?: string;
  hireDate?: string;
  dateOfBirth?: string;
}

export interface UpdateEmployee {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  salary?: number;
  position?: string;
  department?: string;
  hireDate?: string;
  dateOfBirth?: string;
}

export interface Feedback {
  id: number;
  employeeId: number;
  fromUserId: number;
  fromUserName: string;
  content: string;
  createdAt: string;
}

export interface CreateFeedback {
  employeeId: number;
  content: string;
}

export interface AbsenceRequest {
  id: number;
  employeeId: number;
  employeeName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  requestedAt: string;
  approvedByUserId?: number;
  approvedByUserName?: string;
  approvedAt?: string;
}

export interface CreateAbsenceRequest {
  startDate: string;
  endDate: string;
  reason: string;
}

export interface UpdateAbsenceStatus {
  status: string;
}
