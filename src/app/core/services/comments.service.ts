import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CommentsService {
  private readonly http = inject(HttpClient)

  getCommentsForPost(postId: string, page: number = 1, limit: number = 10): Observable<any>
  {
    return this.http.get(`${environment.baseUrl}/posts/${postId}/comments?page=${page}&limit=${limit}`)
  }

  addComment(postId: string, commentPayload: FormData): Observable<any>
  {
    return this.http.post(`${environment.baseUrl}/posts/${postId}/comments`, commentPayload)
  }

  getRepliesForComment(postId: string, commentId: string, page: number = 1, limit: number = 10): Observable<any>
  {
    return this.http.get(`${environment.baseUrl}/posts/${postId}/comments/${commentId}/replies?page=${page}&limit=${limit}`)
  }

  addReply(postId: string, commentId: string, replyPayload: FormData): Observable<any>
  {
    return this.http.post(`${environment.baseUrl}/posts/${postId}/comments/${commentId}/replies`, replyPayload)
  }

  updateComment(postId: string, commentId: string, commentPayload: FormData): Observable<any>
  {
    return this.http.put(`${environment.baseUrl}/posts/${postId}/comments/${commentId}`, commentPayload)
  }

  deleteComment(postId: string, commentId: string): Observable<any>
  {
    return this.http.delete(`${environment.baseUrl}/posts/${postId}/comments/${commentId}`)
  }
  toggleCommentLike(postId: string, commentId: string): Observable<any>
  {
    return this.http.put(`${environment.baseUrl}/posts/${postId}/comments/${commentId}/like`, null)
  }
}
