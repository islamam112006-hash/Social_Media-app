import { Component, effect, inject, OnInit } from '@angular/core';

import { Post } from '../../../../core/models/post.interface';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { PostsService } from '../../../../core/services/posts.service';
import { PostStateService } from '../../../../core/services/post-state.service';
import { PostActionsService } from '../../../../core/services/post-actions.service';

@Component({
  selector: 'app-feed',
  imports: [PostCardComponent],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent implements OnInit {

  private readonly postsService = inject(PostsService)
  private readonly postStateService = inject(PostStateService);
  private readonly postActionsService = inject(PostActionsService)
  feedPosts: Post[] = []

  constructor() {
    // React to new posts from the layout
    effect(() => {
      const latestPublishedPost = this.postStateService.latestPublishedPost();
      if (latestPublishedPost) {
        const isPostAlreadyInFeed = this.feedPosts.some(
          existingPost => existingPost._id === latestPublishedPost._id
        );
        if (!isPostAlreadyInFeed) {
          this.feedPosts.unshift(latestPublishedPost);
        }
      }
    });
  }
  
  ngOnInit(): void {
    this.loadcommunityFeed()
  }
  
  loadcommunityFeed(): void {
    this.postsService.getCommunityPosts().subscribe(
      {
        next : (res)=>{
          console.log(res)
          this.feedPosts = res.data.posts
        },
        error : (err)=>{
          console.log(err)
        }, 
        complete : ()=>{
          this.feedPosts = this.postActionsService.applyCurrentUserLikeState(this.feedPosts);
        }
      }
    )
  }

  togglePostLike(post: Post): void {
    this.postActionsService.toggleLike(post).subscribe({
      error: (err) => console.log(err),
    });
  }

  togglePostSave(post: Post): void {
    this.postActionsService.toggleSave(post).subscribe({
      error: (err) => console.log(err),
    });
  }
}
