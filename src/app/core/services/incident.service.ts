import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface IncidentProjectSummary {
  id: string;
  name: string;
  code: string;
}

export interface IncidentResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  createdBy: string;
  updatedBy: string;
  tenantId: string | null;
  incidentNumber: string;
  project: IncidentProjectSummary;
  title: string;
  shortDescription: string;
  urgency: string;
  impact: string;
  priority: string;
  category: string;
  subCategory: string;
  status: string;
  assigneeId: string | null;
  reporterId: string | null;
}

export interface IncidentPageResponse {
  content: IncidentResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface CreateIncidentPayload {
  title: string;
  shortDescription: string;
  urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  impact: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  subCategory: string;
}

@Injectable({ providedIn: 'root' })
export class IncidentService {
  private readonly baseUrl = `${environment.apiBaseUrl}/project-service/api/projects`;

  constructor(private http: HttpClient) {}

  getIncidentsByProject(projectId: string, page = 0, size = 20): Observable<IncidentPageResponse> {
    const safeId = (projectId || '').trim();
    const url = `${this.baseUrl}/${encodeURIComponent(safeId)}/incidents?page=${page}&size=${size}`;
    return this.http.get<IncidentPageResponse>(url);
  }

  createIncident(projectId: string, payload: CreateIncidentPayload): Observable<IncidentResponse> {
    const safeId = (projectId || '').trim();
    const url = `${this.baseUrl}/${encodeURIComponent(safeId)}/incidents`;
    return this.http.post<IncidentResponse>(url, payload);
  }
}
