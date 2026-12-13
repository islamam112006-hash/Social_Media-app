import { Injectable, signal } from '@angular/core';
import { Post } from '../models/post.interface';

@Injectable({
  providedIn: 'root',
})
export class PostStateService {
  private readonly latestPublishedPostSignal = signal<Post | null>(null);

  readonly latestPublishedPost = this.latestPublishedPostSignal.asReadonly();

  announcePublishedPost(post: Post): void {
    this.latestPublishedPostSignal.set(post);
  }

  clearPublishedPost(): void {
    this.latestPublishedPostSignal.set(null);
  }
}
