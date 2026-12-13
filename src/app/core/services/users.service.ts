import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly httpClient = inject(HttpClient)

  getFollowSuggestions(suggestionLimit: number = 5): Observable<any> {
    return this.httpClient.get(
      `${environment.baseUrl}/users/suggestions?limit=${suggestionLimit}`
    )
  }
  searchSuggestions(
    pageNumber: number = 1,
    pageSize: number = 20,
    searchTerm: string = ''
  ): Observable<any> {
    return this.httpClient.get(
      `${environment.baseUrl}/users/suggestions?page=${pageNumber}&limit=${pageSize}&q=${searchTerm}`
    );
  }

  toggleUserFollow(userId: string): Observable<any>
  {
    return this.httpClient.put(`${environment.baseUrl}/users/${userId}/follow`, null)
  }

  getCurrentUserProfile(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/profile-data`)
  }

  uploadProfilePhoto(photoPayload: FormData): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/users/upload-photo`, photoPayload)
  }

  getUserProfileById(userId: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/${userId}/profile`)
  }
  getPostsByUserId(userId: string): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}/users/${userId}/posts`)
  }
  uploadProfileCover(coverPayload: FormData): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}/users/upload-cover`, coverPayload)
  }
  deleteProfileCover(): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}/users/cover`)
  }
}
