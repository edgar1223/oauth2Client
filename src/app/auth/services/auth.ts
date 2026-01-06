import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private TOKEN_URL = 'http://localhost:9000/oauth2/token';
  private CLIENT_ID = 'visorus-erp-client';
  private CLIENT_SECRET = 'erp-secret-123';
  private REDIRECT_URI = 'http://localhost:4200/oauth/callback';

  private TOKEN_KEY = 'access_token';
  private REFRESH_KEY = 'refresh_token';

  constructor(private http: HttpClient) {}

  exchangeCodeForToken(code: string) {
    const body = new HttpParams()
      .set('grant_type', 'authorization_code')
      .set('code', code)
      .set('redirect_uri', this.REDIRECT_URI);

    const basicAuth = btoa(`${this.CLIENT_ID}:${this.CLIENT_SECRET}`);

    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${basicAuth}`,
    });

    return this.http
      .post<any>(this.TOKEN_URL, body.toString(), { headers })
      .pipe(
        tap((response) => {
          console.log("repuesta",response)
          localStorage.setItem(this.TOKEN_KEY, response.access_token);
          localStorage.setItem(this.REFRESH_KEY, response.refresh_token);
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.clear();
    window.location.href = '/login';
  }
}

