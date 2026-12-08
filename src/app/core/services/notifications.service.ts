import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotificationsService {
  private readonly httpClient = inject(HttpClient)
  

  getNotifications(
    onlyUnread: boolean = false,
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<any>
  {
    if (onlyUnread === false)
      return this.httpClient.get(
        `${environment.baseUrl}/notifications?page=${pageNumber}&limit=${pageSize}`
      )
    else 
      return this.httpClient.get(
        `${environment.baseUrl}/notifications?unread=${onlyUnread}&page=${pageNumber}&limit=${pageSize}`
      )
  }

  getUnreadNotificationCount(): Observable<any>
  {
    return this.httpClient.get(`${environment.baseUrl}/notifications/unread-count`)
  }

  markNotificationAsRead(notificationId: string): Observable<any>
  {
    return this.httpClient.patch(
      `${environment.baseUrl}/notifications/${notificationId}/read`,
      notificationId
    )
    
  }

  markAllNotificationsAsRead(): Observable<any>
  {
    return this.httpClient.patch(`${environment.baseUrl}/notifications/read-all`, null)
  }
}
