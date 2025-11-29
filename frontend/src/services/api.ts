import axios, { type AxiosInstance } from 'axios';
import type {
  LoginRequest,
  LoginResponse,
  Employee,
  UpdateEmployee,
  Feedback,
  CreateFeedback,
  AbsenceRequest,
  CreateAbsenceRequest,
  UpdateAbsenceStatus,
} from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  // Auth endpoints
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.api.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  }

  // Employee endpoints
  async getEmployees(): Promise<Employee[]> {
    const response = await this.api.get<Employee[]>('/employees');
    return response.data;
  }

  async getEmployee(id: number): Promise<Employee> {
    const response = await this.api.get<Employee>(`/employees/${id}`);
    return response.data;
  }

  async updateEmployee(id: number, data: UpdateEmployee): Promise<Employee> {
    const response = await this.api.put<Employee>(`/employees/${id}`, data);
    return response.data;
  }

  // Feedback endpoints
  async getFeedbackForEmployee(employeeId: number): Promise<Feedback[]> {
    const response = await this.api.get<Feedback[]>(`/feedbacks/employee/${employeeId}`);
    return response.data;
  }

  async createFeedback(data: CreateFeedback): Promise<Feedback> {
    const response = await this.api.post<Feedback>('/feedbacks', data);
    return response.data;
  }

  // Absence endpoints
  async getAbsenceRequests(): Promise<AbsenceRequest[]> {
    const response = await this.api.get<AbsenceRequest[]>('/absences');
    return response.data;
  }

  async createAbsenceRequest(data: CreateAbsenceRequest): Promise<AbsenceRequest> {
    const response = await this.api.post<AbsenceRequest>('/absences', data);
    return response.data;
  }

  async updateAbsenceStatus(id: number, data: UpdateAbsenceStatus): Promise<AbsenceRequest> {
    const response = await this.api.put<AbsenceRequest>(`/absences/${id}/status`, data);
    return response.data;
  }
}

export default new ApiService();
