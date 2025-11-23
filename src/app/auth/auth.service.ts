import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

export interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
}

export interface LoginPayload {
  emailOrMobile: string;
  password: string;
}

export interface OAuthTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  scope?: string;
  refresh_token?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly signupUrl = `${environment.apiBaseUrl}/user-service/api/users/signup`;
  private readonly loginUrl = `${environment.apiBaseUrl}/auth-service/oauth2/token`;

  constructor(private http: HttpClient) {}

  signup(payload: SignupPayload): Observable<unknown> {
    return this.http.post(this.signupUrl, payload, {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  login(payload: LoginPayload): Observable<OAuthTokenResponse> {
    const username = (payload.emailOrMobile || '').trim();
    const password = (payload.password || '').trim();

    const body = new URLSearchParams();
    body.set('grant_type', 'urn:ietf:params:oauth:grant-type:skillrat-password');
    body.set('username', username);
    body.set('password', password);

    const clientId = environment.oauthClientId;
    const clientSecret = environment.oauthClientSecret;
    const basicToken = typeof btoa === 'function'
      ? btoa(`${clientId}:${clientSecret}`)
      : Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    return this.http
      .post<OAuthTokenResponse>(this.loginUrl, body.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Authorization: `Basic ${basicToken}`,
        },
      })
      .pipe(
        tap((tokenResponse) => {
          if (tokenResponse && tokenResponse.access_token) {
            localStorage.setItem('access_token', tokenResponse.access_token);
          }
        }),
      );
  }
}
