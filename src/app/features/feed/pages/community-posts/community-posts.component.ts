import { Component, effect, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Post } from '../../../../core/models/post.interface';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { PostActionsService } from '../../../../core/services/post-actions.service';
import { PostStateService } from '../../../../core/services/post-state.service';

@Component({
  selector: 'app-community-posts',
  imports: [PostCardComponent],
  templateUrl: './community-posts.component.html',
  styleUrl: './community-posts.component.css',
})
export class CommunityPostsComponent implements OnInit {
  
  private readonly postsService = inject(PostsService);
  private readonly postStateService = inject(PostStateService);
  private readonly postActionsService = inject(PostActionsService);

  posts: Post[] = [];

  constructor() {
    // React to new posts from the layout
    effect(() => {
      const latestPublishedPost = this.postStateService.latestPublishedPost();
      if (latestPublishedPost) {
        const exists = this.posts.some(p => p._id === latestPublishedPost._id);
        if (!exists) {
          this.posts.unshift(latestPublishedPost);
        }
      }
    });
  }

  ngOnInit(): void {
    this.loadCommunityPosts();
  }

  loadCommunityPosts(): void
  {
    this.postsService.getCommunityPosts().subscribe({
      next : (res)=> {
        console.log(res)
        this.posts = res.data.posts
      },
      error : (err) => {
        console.log(err)
      },
      complete : ()=> {
        this.posts = this.postActionsService.applyCurrentUserLikeState(this.posts);
      }
    })
  }

  toggleLike(post: Post): void {
    this.postActionsService.toggleLike(post).subscribe({
      error: (err) => console.log(err),
    });
  }

  toggleSave(post: Post): void {
    this.postActionsService.toggleSave(post).subscribe({
      error: (err) => console.log(err),
    });
  }
}
