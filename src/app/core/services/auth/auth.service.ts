import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap, map, catchError } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

export interface User {
  id: number;
  name: string;
  email: string;
  // add other fields from your User model
}

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;
  baseUrl = 'http://127.0.0.1:8000';
  currentUser: User | null = null;

  constructor(private http: HttpClient) {}

  /**
   * Get CSRF Cookie (required for session-based SPA auth)
   */
  getCsrfCookie(): Observable<any> {
    return this.http.get(`${this.baseUrl}/sanctum/csrf-cookie`, { withCredentials: true });
  }

  /**
   * Login user
   */
  login(email: string, password: string): Observable<User> {
    return this.http.post<ApiResponse<User>>(
      `${this.apiUrl}/auth/login`,
      { email, password },
      { withCredentials: true }
    ).pipe(
      tap(res => {
        console.log('LOGIN RESPONSE:', res);

        if (!res || !res.data) {
          throw new Error('Invalid response structure');
        }

        this.currentUser = res.data;
      }),
      map(res => res.data)
    );
  }

  /**
   * Register user
   */
  register(name: string, email: string, password: string, password_confirmation: string): Observable<User> {
    return this.http.post<ApiResponse<User>>(
      `${this.apiUrl}/auth/register`,
      { name, email, password, password_confirmation },
      { withCredentials: true }
    ).pipe(
      tap(res => this.currentUser = res.data),
      map(res => res.data)
    );
  }

  /**
   * Logout
   */
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/logout`, {}, { withCredentials: true }).pipe(
      tap(() => this.currentUser = null)
    );
  }

  /**
   * Get authenticated user
   */
  fetchUser(): Observable<User | null> {
    return this.http.get<{ status: string; message: string; data: User }>(
      `${this.apiUrl}/auth/user`,
      { withCredentials: true }
    ).pipe(
      tap(res => this.currentUser = res.data),
      map(res => res.data),
      catchError(() => of(null))
    );
  }

  /**
   * Forgot password
   */
  forgotPassword(email: string): Observable<any> {
    return this.http.post<{ status: string; message: string; data: any }>(
      `${this.apiUrl}/auth/forgot-password`,
      { email },
      { withCredentials: true }
    );
  }

  /**
   * Reset password
   */
  resetPassword(token: string, email: string, password: string, password_confirmation: string): Observable<any> {
    return this.http.post<{ status: string; message: string; data: any }>(
      `${this.apiUrl}/auth/reset-password`,
      { token, email, password, password_confirmation },
      { withCredentials: true }
    );
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.currentUser;
  }
}