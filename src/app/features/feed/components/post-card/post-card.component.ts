import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostHeaderComponent } from './post-header/post-header.component';
import { PostContentComponent } from './post-content/post-content.component';
import { PostStatsComponent } from './post-stats/post-stats.component'
import { PostActionsComponent } from './post-actions/post-actions.component';
import { Post } from '../../../../core/models/post.interface';
import { CommentsSectionComponent } from './comments-section/comments-section.component';
import { ShareModalComponent } from './share-modal/share-modal.component';
import { PostsService } from '../../../../core/services/posts.service';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-post-card',
  imports: [PostHeaderComponent,
    PostContentComponent,
    PostStatsComponent,
    PostActionsComponent,
    CommentsSectionComponent,
    ShareModalComponent,
    FormsModule],
  templateUrl: './post-card.component.html',
  styleUrl: './post-card.component.css',
})
export class PostCardComponent {
  @Input({ required: true }) post!: Post;
  @Output() likeRequested = new EventEmitter<Post>();
  @Output() saveRequested = new EventEmitter<Post>();
  @Output() deleted = new EventEmitter<Post>();

  private readonly postsService = inject(PostsService);
  private readonly toastr = inject(ToastrService);

  isCommentsSectionVisible = false;
  isShareModalVisible = false;

  isEditModalVisible = false;
  editBody = '';
  isSavingEdit = false;

  isDeleting = false;
  isDeleted = false;

  toggleCommentsSection(): void {
    this.isCommentsSectionVisible = !this.isCommentsSectionVisible;
  }

  // ── SHARE ────────────────────────────────────────────────
  openShareModal(): void {
    this.isShareModalVisible = true;
  }

  closeShareModal(): void {
    this.isShareModalVisible = false;
  }

  onPostShared(): void {
    this.isShareModalVisible = false;
    this.post.sharesCount = (this.post.sharesCount ?? 0) + 1;
  }

  // ── EDIT ─────────────────────────────────────────────────
  openEditModal(): void {
    this.editBody = this.post.body ?? '';
    this.isEditModalVisible = true;
  }

  closeEditModal(): void {
    if (this.isSavingEdit) return;
    this.isEditModalVisible = false;
  }

  saveEdit(): void {
    const newBody = this.editBody.trim();
    if (this.isSavingEdit || !newBody) return;

    this.isSavingEdit = true;
    const formData = new FormData();
    formData.append('body', newBody);

    this.postsService.updatePost(this.post._id, formData).subscribe({
      next: (res) => {
        this.post.body = res?.data?.post?.body ?? newBody;
        this.isSavingEdit = false;
        this.isEditModalVisible = false;
        this.toastr.success('Post updated');
      },
      error: (err) => {
        console.log(err);
        this.isSavingEdit = false;
        this.toastr.error('Could not update the post');
      },
    });
  }

  // ── DELETE ───────────────────────────────────────────────
  async deletePost(): Promise<void> {
    if (this.isDeleting) return;

    const result = await Swal.fire({
      title: 'Delete this post?',
      text: "This can't be undone.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#ff5c7a',
      cancelButtonColor: '#161f28',
      background: '#111820',
      color: '#e8eef5',
      iconColor: '#ff5c7a',
    });

    if (!result.isConfirmed) return;

    this.isDeleting = true;
    this.postsService.deletePostById(this.post._id).subscribe({
      next: () => {
        this.isDeleting = false;
        this.isDeleted = true;
        this.toastr.success('Post deleted');
        this.deleted.emit(this.post);
      },
      error: (err) => {
        console.log(err);
        this.isDeleting = false;
        this.toastr.error('Could not delete the post');
      },
    });
  }
}
