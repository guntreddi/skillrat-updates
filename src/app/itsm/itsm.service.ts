import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { EmployeesListResponse, MeBusinessResponse, UserService } from '../core/services/user.service';

export type ItsmPriority = 'Low' | 'Medium' | 'High' | 'Critical';

// Core ITSM incident shape used across components
export interface ItsmIncident {
  id: string;
  title: string;
  priority: ItsmPriority;
  category: 'Cloud' | 'Software';
  subcategory?: string;
  createdOn: string;
  // Optional extras used in some views
  status?: string;
  updated?: string;
  description?: string;
  assignee?: string;
  reporter?: string;
}

export interface NewIncidentPayload {
  title: string;
  description: string;
  urgency: ItsmPriority;
  impact: 'Low' | 'Medium' | 'High';
  category: string;
  subcategory?: string;
}

// Full incident details shape as returned by the backend /project-service/api/incidents/{id}
export interface ItsmIncidentDetailsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  createdBy: string;
  updatedBy: string;
  tenantId: string | null;
  incidentNumber: string;
  project: {
    id: string;
    createdDate: string;
    updatedDate: string;
    createdBy: string;
    updatedBy: string;
    tenantId: string | null;
    name: string;
    code: string;
    description: string;
    b2bUnitId: string;
    holidayCalendarId: string | null;
    startDate: string;
    endDate: string;
    members: any[];
    client: {
      id: string;
      createdDate: string;
      updatedDate: string;
      createdBy: string;
      updatedBy: string;
      tenantId: string | null;
      name: string;
      primaryContactEmail: string;
      secondaryContactEmail: string;
    } | null;
    status: string;
  };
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

export interface ItsmIncidentCommentResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  createdBy: string;
  updatedBy: string;
  tenantId: string | null;
  incident: ItsmIncidentDetailsResponse;
  authorId: string;
  body: string;
  editedAt: string | null;
}

export interface ItsmIncidentCommentsPageResponse {
  content: ItsmIncidentCommentResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class ItsmService {
  private readonly incidentDetailsBaseUrl = `${environment.apiBaseUrl}/project-service/api/incidents`;

  constructor(private http: HttpClient, private userService: UserService) {}

  private assignedIncidents: ItsmIncident[] = [
    {
      id: 'INC-1301',
      title: 'API latency in payments service',
      priority: 'High',
      category: 'Cloud',
      createdOn: '2025-05-01',
    },
    {
      id: 'INC-1299',
      title: 'Error 500 on profile page',
      priority: 'Critical',
      category: 'Software',
      createdOn: '2025-04-28',
    },
    {
      id: 'INC-1295',
      title: 'Slow login for EU users',
      priority: 'Medium',
      category: 'Cloud',
      createdOn: '2025-04-20',
    },
    {
      id: 'INC-1290',
      title: 'Intermittent SSO failures',
      priority: 'High',
      category: 'Cloud',
      createdOn: '2025-04-10',
    },
    {
      id: 'INC-1288',
      title: 'Email alerts not sending',
      priority: 'Medium',
      category: 'Software',
      createdOn: '2025-04-08',
    },
    {
      id: 'INC-1285',
      title: 'Dashboard widgets not loading',
      priority: 'Low',
      category: 'Software',
      createdOn: '2025-04-05',
    },
    {
      id: 'INC-1280',
      title: 'Network packet loss in DC-2',
      priority: 'High',
      category: 'Cloud',
      createdOn: '2025-03-30',
    },
    {
      id: 'INC-1275',
      title: 'Access issues for new hires',
      priority: 'Medium',
      category: 'Software',
      createdOn: '2025-03-25',
    },
    {
      id: 'INC-1270',
      title: 'Intermittent cache timeouts',
      priority: 'Low',
      category: 'Cloud',
      createdOn: '2025-03-20',
    },
  ];

  private openIncidents: ItsmIncident[] = [
    {
      id: 'INC-1301',
      title: 'Payment service latency',
      priority: 'High',
      category: 'Cloud',
      createdOn: '2025-05-02',
      status: 'Open',
      updated: '12 min ago',
      description: 'Elevated response times from payment gateway',
      assignee: 'SRE Team',
      reporter: 'Vamsi Chadararam',
    },
  ];

  getAssignedIncidents(): Observable<ItsmIncident[]> {
    return of(this.assignedIncidents);
  }

  getOpenIncidents(): Observable<ItsmIncident[]> {
    return of(this.openIncidents);
  }

  // Load a single incident by ID from the real backend API
  getIncidentById(id: string): Observable<ItsmIncidentDetailsResponse> {
    const safeId = (id || '').trim();
    const url = `${this.incidentDetailsBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.get<ItsmIncidentDetailsResponse>(url);
  }

  // Load employees for the current business (used for assignee dropdowns)
  getEmployees(page = 0, size = 100): Observable<EmployeesListResponse> {
    return this.userService.getMyBusiness().pipe(
      switchMap((me: MeBusinessResponse) =>
        this.userService.getEmployees(me.b2bUnitId, page, size, {
          sort: 'hireDate,desc',
        }),
      ),
    );
  }

  updateIncidentReporter(incidentId: string, userId: string): Observable<ItsmIncidentDetailsResponse> {
    const safeId = (incidentId || '').trim();
    const url = `${this.incidentDetailsBaseUrl}/${encodeURIComponent(safeId)}/reporter`;
    return this.http.put<ItsmIncidentDetailsResponse>(url, { userId });
  }

  updateIncidentStatus(incidentId: string, status: string): Observable<ItsmIncidentDetailsResponse> {
    const safeId = (incidentId || '').trim();
    const url = `${this.incidentDetailsBaseUrl}/${encodeURIComponent(safeId)}/status`;
    return this.http.put<ItsmIncidentDetailsResponse>(url, { status });
  }

  postIncidentComment(incidentId: string, body: string): Observable<ItsmIncidentCommentResponse> {
    const safeId = (incidentId || '').trim();
    const url = `${this.incidentDetailsBaseUrl}/${encodeURIComponent(safeId)}/comments`;
    return this.http.post<ItsmIncidentCommentResponse>(url, { body });
  }

  getIncidentComments(incidentId: string, page = 0, size = 20): Observable<ItsmIncidentCommentsPageResponse> {
    const safeId = (incidentId || '').trim();
    const url = `${this.incidentDetailsBaseUrl}/${encodeURIComponent(safeId)}/comments?page=${page}&size=${size}`;
    return this.http.get<ItsmIncidentCommentsPageResponse>(url);
  }

  createIncident(payload: NewIncidentPayload): Observable<ItsmIncident> {
    const now = new Date();
    const id = `INC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newIncident: ItsmIncident = {
      id,
      title: payload.title || 'Untitled incident',
      priority: (payload.urgency as ItsmPriority) || 'Medium',
      category: payload.category as 'Cloud' | 'Software',
      subcategory: payload.subcategory,
      createdOn: now.toISOString().slice(0, 10),
      status: 'Open',
      updated: 'Just now',
      description:
        payload.description ||
        `${payload.impact} impact in ${payload.category}${
          payload.subcategory ? ' - ' + payload.subcategory : ''
        }`,
    };

    // Add to open list and assigned list for demo purposes
    this.assignedIncidents = [newIncident, ...this.assignedIncidents];
    this.openIncidents = [newIncident, ...this.openIncidents];

    return of(newIncident);
  }
}
