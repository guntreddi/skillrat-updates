import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface MeBusinessResponse {
  business: unknown | null;
  roles: string[];
  b2bUnitId: string;
  id: string;
  email: string;
}

export interface MeUserResponse {
  id: string;
  email: string;
  roles: string[];
  firstName?: string;
  lastName?: string;
}

export interface BusinessAddressPayload {
  line1: string;
  line2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
}

export interface CreateBusinessPayload {
  name: string;
  type: string;
  contactEmail: string;
  contactPhone: string;
  website: string;
  address: BusinessAddressPayload;
}

export interface AdminUserPayload {
  b2bUnitId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
}

export interface AdminUserResponse {
  id: string;
  username: string;
  email: string;
  mobile: string;
  firstName: string;
  lastName: string;
  active: boolean;
  roles: unknown[];
  b2bUnitId: string | null;
}

export interface PagedAdminUsersResponse {
  content: AdminUserResponse[];
  totalPages: number;
  totalElements: number;
  number: number;
  size: number;
  numberOfElements: number;
}
export interface DepartmentPayload {
  name: string;
  description: string;
  b2bUnitId: string;
  active: boolean;
}

export interface EmployeePayload {
  b2bUnitId: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  designation: string;
  department: string;
  employmentType: string;
  hireDate: string;
  dateOfBirth: string;
}

export interface EmployeeResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  employeeCode: string;
  designation: string;
  department: string;
  hireDate: string;
  employmentType: string;
  reportingManager?: unknown | null;
  dateOfBirth?: string;
}

export interface EmployeesListResponse {
  items: EmployeeResponse[];
  total: number;
  page: number;
  size: number;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly meBusinessUrl = `${environment.apiBaseUrl}/user-service/api/users/me/business`;
  private readonly meUserUrl = `${environment.apiBaseUrl}/user-service/api/users/me`;
  private readonly onboardBusinessUrl = `${environment.apiBaseUrl}/organisation-service/api/b2b/onboard/self`;
  private readonly adminUsersBaseUrl = `${environment.apiBaseUrl}/user-service/api/admin/users`;
  private readonly departmentsUrl = `${environment.apiBaseUrl}/organisation-service/api/departments`;
  private readonly employeesBaseUrl = `${environment.apiBaseUrl}/user-service/api/admin/employees`;

  constructor(private http: HttpClient) {}

  getMyBusiness(): Observable<MeBusinessResponse> {
    return this.http.get<MeBusinessResponse>(this.meBusinessUrl);
  }

  getMe(): Observable<MeUserResponse> {
    return this.http.get<MeUserResponse>(this.meUserUrl);
  }

  createBusiness(payload: CreateBusinessPayload): Observable<unknown> {
    return this.http.post(this.onboardBusinessUrl, payload);
  }

  getAdminUsers(
    b2bUnitId: string,
    page = 0,
    size = 20,
    q?: string,
  ): Observable<PagedAdminUsersResponse> {
    const params: string[] = [];
    params.push(`page=${page}`);
    params.push(`size=${size}`);
    const safeB2bUnitId = (b2bUnitId || '').trim().replace(/['"]/g, '');
    params.push(`b2bUnitId=${encodeURIComponent(safeB2bUnitId)}`);

    const term = (q || '').trim();
    if (term) {
      params.push(`q=${encodeURIComponent(term)}`);
    }

    const query = params.join('&');
    const url = `${this.adminUsersBaseUrl}?${query}`;
    return this.http.get<PagedAdminUsersResponse>(url);
  }

  getAdminUserById(id: string): Observable<AdminUserResponse> {
    const safeId = (id || '').trim();
    const url = `${this.adminUsersBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.get<AdminUserResponse>(url);
  }

  createAdminUser(payload: AdminUserPayload): Observable<AdminUserResponse> {
    return this.http.post<AdminUserResponse>(this.adminUsersBaseUrl, payload);
  }

  updateAdminUser(id: string, payload: AdminUserPayload): Observable<AdminUserResponse> {
    const safeId = (id || '').trim();
    const url = `${this.adminUsersBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.put<AdminUserResponse>(url, payload);
  }

  deleteAdminUser(id: string): Observable<unknown> {
    const safeId = (id || '').trim();
    const url = `${this.adminUsersBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.delete(url);
  }

  createDepartment(payload: DepartmentPayload): Observable<unknown> {
    return this.http.post(this.departmentsUrl, payload);
  }

  getDepartments(
    b2bUnitId: string,
    page = 0,
    size = 20,
    options?: { query?: string; sortBy?: string; direction?: string },
  ): Observable<unknown> {
    const safeB2bUnitId = (b2bUnitId || '').trim().replace(/['"]/g, '');
    const params: string[] = [];
    params.push(`b2bUnitId=${encodeURIComponent(safeB2bUnitId)}`);
    params.push(`page=${page}`);
    params.push(`size=${size}`);

    if (options?.query) {
      const safeQuery = options.query.trim().replace(/['"]/g, '');
      if (safeQuery) {
        params.push(`query=${encodeURIComponent(safeQuery)}`);
      }
    }

    const sortBy = options?.sortBy || 'name';
    const direction = (options?.direction || 'asc').replace(/['"]/g, '');
    params.push(`sortBy=${encodeURIComponent(sortBy)}`);
    params.push(`direction=${encodeURIComponent(direction)}`);

    const queryString = params.join('&');
    const url = `${this.departmentsUrl}/search?${queryString}`;
    return this.http.get<unknown>(url);
}


  getEmployees(
    b2bUnitId: string,
    page = 0,
    size = 20,
    options?: { designation?: string; employmentType?: string; q?: string; sort?: string },
  ): Observable<EmployeesListResponse> {
    const params: string[] = [];
    params.push(`page=${page}`);
    params.push(`size=${size}`);
    const safeB2bUnitId = (b2bUnitId || '').trim().replace(/['"]/g, '');
    params.push(`b2bUnitId=${encodeURIComponent(safeB2bUnitId)}`);

    if (options?.designation) {
      params.push(`designation=${encodeURIComponent(options.designation)}`);
    }
    if (options?.employmentType) {
      params.push(`employmentType=${encodeURIComponent(options.employmentType)}`);
    }
    if (options?.q) {
      const term = options.q.trim();
      if (term) {
        params.push(`q=${encodeURIComponent(term)}`);
      }
    }
    if (options?.sort) {
      params.push(`sort=${encodeURIComponent(options.sort)}`);
    }

    const query = params.join('&');
    const url = `${this.employeesBaseUrl}?${query}`;
    return this.http.get<EmployeesListResponse>(url);
  }

  getEmployeeById(id: string): Observable<EmployeeResponse> {
    const safeId = (id || '').trim();
    const url = `${this.employeesBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.get<EmployeeResponse>(url);
  }

  createEmployee(payload: EmployeePayload): Observable<EmployeeResponse> {
    return this.http.post<EmployeeResponse>(this.employeesBaseUrl, payload);
  }

  updateEmployee(id: string, payload: EmployeePayload): Observable<EmployeeResponse> {
    const safeId = (id || '').trim();
    const url = `${this.employeesBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.put<EmployeeResponse>(url, payload);
  }

  deleteEmployee(id: string): Observable<unknown> {
    const safeId = (id || '').trim();
    const url = `${this.employeesBaseUrl}/${encodeURIComponent(safeId)}`;
    return this.http.delete(url);
  }
}
