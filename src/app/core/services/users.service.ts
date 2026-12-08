import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly http = inject(HttpClient)

  getFollowSuggestions(limit: number = 5): Observable<any> {
    return this.http.get(`${environment.baseUrl}/users/suggestions?limit=${limit}`)
  }
  searchSuggestions(page: number = 1, limit: number = 20, q: string = ''): Observable<any> {
    return this.http.get(
      `${environment.baseUrl}/users/suggestions?page=${page}&limit=${limit}&q=${q}`
    );
  }

  toggleUserFollow(userId: string): Observable<any>
  {
    return this.http.put(`${environment.baseUrl}/users/${userId}/follow`, null)
  }

  getCurrentUserProfile(): Observable<any> {
    return this.http.get(`${environment.baseUrl}/users/profile-data`)
  }

  uploadProfilePhoto(photoPayload: FormData): Observable<any> {
    return this.http.put(`${environment.baseUrl}/users/upload-photo`, photoPayload)
  }

  getUserProfileById(userId: string): Observable<any> {
    return this.http.get(`${environment.baseUrl}/users/${userId}/profile`)
  }
  getPostsByUserId(userId: string): Observable<any> {
    return this.http.get(`${environment.baseUrl}/users/${userId}/posts`)
  }
  uploadProfileCover(coverPayload: FormData): Observable<any> {
    return this.http.put(`${environment.baseUrl}/users/upload-cover`, coverPayload)
  }
  deleteProfileCover(): Observable<any> {
    return this.http.delete(`${environment.baseUrl}/users/cover`)
  }
}
