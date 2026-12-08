import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient)
  private router = inject(Router)

  register(registrationPayload: any): Observable<any> {
    return this.http.post(environment.baseUrl + "/users/signup", registrationPayload)
  }

  login(loginPayload: any): Observable<any> {
    return this.http.post(environment.baseUrl + "/users/signin", loginPayload)
  }

  logout(): void {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    this.router.navigate(['/login'])
  }

  changePassword(passwordPayload: object): Observable<any> {
    return this.http.patch(environment.baseUrl + "/users/change-password", passwordPayload)
  }
}
