import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly http = inject(HttpClient)

  getCommunityPosts(): Observable<any> {
    return this.http.get(environment.baseUrl + `/posts`)
  }
  getFollowingFeed(): Observable<any> {
    return this.http.get(environment.baseUrl + `/posts/feed?only=following&limit=20&page=1`)
  }
  getBookmarkedPosts(): Observable<any> {
    return this.http.get(`${environment.baseUrl}/users/bookmarks?limit=20&page=1`)
  }
  getCurrentUserPosts(limit: number = 20, page: number = 1): Observable<any> {
    return this.http.get(`${environment.baseUrl}/posts/feed?only=me&limit=${limit}&page=${page}`)
  }
  publishPost(postPayload: any): Observable<any> {
    return this.http.post(environment.baseUrl + `/posts`, postPayload)
  }

  getPostById(postId: string): Observable<any> {
    return this.http.get(environment.baseUrl + `/posts/${postId}`)
  }
  deletePostById(postId: string): Observable<any> {
    return this.http.delete(environment.baseUrl + `/posts/${postId}`)
  }
  getPostLikers(postId: string): Observable<any> {
    return this.http.get(environment.baseUrl + `/posts/${postId}/likes`)
  }
  togglePostLike(postId: string): Observable<any> {
    return this.http.put(environment.baseUrl + `/posts/${postId}/like`, null)
  }
  togglePostBookmark(postId: string): Observable<any> {
    return this.http.put(environment.baseUrl + `/posts/${postId}/bookmark`, null)
  }
  

  sharePost(postId: string, sharePayload: FormData): Observable<any> {
    return this.http.post(environment.baseUrl + `/posts/${postId}/share`, sharePayload)
  }
  updatePost(postId: string, postPayload: FormData): Observable<any> {
    return this.http.put(environment.baseUrl + `/posts/${postId}`, postPayload)
  }

}
