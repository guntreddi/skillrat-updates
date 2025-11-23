import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ProjectClientPayload {
  name: string;
  primaryContactEmail: string;
  secondaryContactEmail: string;
}

export interface CreateProjectPayload {
  b2bUnitId: string;
  name: string;
  code: string;
  startDate: string;
  endDate: string;
  description: string;
  projectType: string;
  client: ProjectClientPayload;
}

export interface ProjectResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  createdBy: string;
  updatedBy: string;
  tenantId: string;
  name: string;
  code: string;
  description: string;
  b2bUnitId: string;
  holidayCalendarId: string | null;
  startDate: string;
  endDate: string;
  status: string;
  client: {
    id: string;
    name: string;
    primaryContactEmail: string;
    secondaryContactEmail: string;
  } | null;
  members?: unknown[];
}

export interface ProjectPageResponse {
  content: ProjectResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly baseUrl = `${environment.apiBaseUrl}/project-service/api/projects`;

  constructor(private http: HttpClient) {}

  getProjects(page = 0, size = 10): Observable<ProjectPageResponse> {
    const url = `${this.baseUrl}?page=${page}&size=${size}`;
    return this.http.get<ProjectPageResponse>(url);
  }

  getProjectById(id: string, page = 0, size = 20): Observable<ProjectResponse> {
    const safeId = (id || '').trim();
    const url = `${this.baseUrl}/${encodeURIComponent(safeId)}?page=${page}&size=${size}`;
    return this.http.get<ProjectResponse>(url);
  }

  createProject(payload: CreateProjectPayload): Observable<ProjectResponse> {
    return this.http.post<ProjectResponse>(this.baseUrl, payload);
  }
}
