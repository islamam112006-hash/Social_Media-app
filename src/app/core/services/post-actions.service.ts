import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { PostsService } from './posts.service';
import { Post } from '../models/post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostActionsService {
  private readonly postApi = inject(PostsService);

  toggleLike(post: Post): Observable<any> {
    return this.postApi.togglePostLike(post._id).pipe(
      tap((res) => {
        if (res.data.liked) {
          post.likesCount++;
          post.isLiked = true;
        } else {
          post.likesCount--;
          post.isLiked = false;
        }
      })
    );
  }

  toggleSave(post: Post): Observable<any> {
    return this.postApi.togglePostBookmark(post._id).pipe(
      tap(() => {
        post.bookmarked = !post.bookmarked;
      })
    );
  }

  applyCurrentUserLikeState(posts: Post[]): Post[] {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    return posts.map(post => ({
      ...post,
      isLiked: post.likes?.includes(storedUser._id) ?? false,
    }));
  }
}