import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, retry, timeout, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface SearchResult {
  policyNumber: string;
  policyRefNo: string;
  policyMobileNumber: string;
  alternateNo?: string;
  chassisNo?: string;
  [key: string]: any;
}

export interface CaseData {
  id: string;
  vehicleNumber?: string;
  policyNumber?: string;
  contactNumber?: string;
  status?: string;
  [key: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class AgentService {
  private apiUrl = environment.serverUrl.replace(/\/+$/, '');

  constructor(private http: HttpClient) {
    console.log('AgentService initialized with API URL:', this.apiUrl);
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Content-Type': 'application/json' });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client Error: ${error.error.message}`;
    } else {
      errorMessage = `Server Error: ${error.status} - ${error.message}`;
      if (error.error?.message) {
        errorMessage += ` | Details: ${error.error.message}`;
      }
    }

    console.error('API Error Details:', {
      status: error.status,
      statusText: error.statusText,
      url: error.url,
      error: error.error,
      message: errorMessage
    });

    return throwError(() => ({
      message: errorMessage,
      status: error.status,
      error: error.error
    }));
  }

  private makeRequest<T>(request: Observable<T>): Observable<T> {
    return request.pipe(
      timeout(30000),
      retry(1),
      catchError(this.handleError)
    );
  }

  // ===== POLICY SEARCH =====
  searchPolicies(searchCriteria: {
    policyNumber?: string;
    policyRefNo?: string;
    policyMobileNumber?: string;
    policyAlternativeNumber?: string;
    policyChassisNumber?: string;
  }): Observable<any> {
    console.log('Searching policies with criteria:', searchCriteria);
    
    // Use the correct endpoint from your old project
    return this.makeRequest(
      this.http.post(`${this.apiUrl}/policy/fetch`, searchCriteria, { headers: this.getHeaders() })
    );
  }

  // ===== CASE SEARCH =====
  searchCases(searchCriteria: {
    skip: number;
    limit: number;
    caseId?: string;
    vehicleNumber?: string;
    company?: string;
    agentHandled?: string;
    policyNumber?: string;
    contactNumber?: string;
    status?: string;
    reestimate?: boolean;
    startDate?: string;
    endDate?: string;
  }): Observable<{ cases: CaseData[]; count: number; pages: number }> {
    console.log('searchCases criteria:', searchCriteria);
    
    return this.makeRequest(
      this.http.post<{ cases: CaseData[]; count: number; pages: number }>(
        `${this.apiUrl}/cases/search`,
        searchCriteria,
        { headers: this.getHeaders() }
      )
    );
  }

  // ===== OTHER METHODS =====
  getAllStates(): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/vendor/states`,
      null,
      { headers: this.getHeaders() }
    ).pipe(
      tap(res => console.log('States Response:', res)),
      catchError(this.handleError)
    );
  }

  getAllDistricts(stateId: string): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/vendor/districts/${stateId}`,
      null,
      { headers: this.getHeaders() }
    ).pipe(
      tap(res => console.log('Districts Response:', res)),
      catchError(this.handleError)
    );
  }

  getAllCompanies(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/company`, { headers: this.getHeaders() }).pipe(
      tap(response => console.log('Companies Response:', response)),
      catchError(this.handleError)
    );
  }

  getAllIssues(): Observable<any> {
    return this.http.get(`${this.apiUrl}/issue`, { headers: this.getHeaders() }).pipe(
      tap(response => console.log('Issues Response:', response)),
      catchError(this.handleError)
    );
  }

  registerCase(caseData: any): Observable<any> {
    return this.makeRequest(
      this.http.post(`${this.apiUrl}/cases`, caseData, { headers: this.getHeaders() })
    );
  }

  getPolicyServicesbyPolicyId(policyID: any): Observable<any> {
    return this.makeRequest(
      this.http.get(`${this.apiUrl}/caseService/services/${policyID}`, { headers: this.getHeaders() })
    );
  }
}