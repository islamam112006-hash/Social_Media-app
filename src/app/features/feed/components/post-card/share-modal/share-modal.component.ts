import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Post } from '../../../../../core/models/post.interface';
import { PostsService } from '../../../../../core/services/posts.service';

@Component({
  selector: 'app-share-modal',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './share-modal.component.html',
})
export class ShareModalComponent {
  @Input({ required: true }) post!: Post;
  @Output() closed = new EventEmitter<void>();
  @Output() shared = new EventEmitter<void>();

  private readonly postsService = inject(PostsService);

  shareBody = signal('');
  isSubmitting = signal(false);
  errorMessage = signal('');

  submit(): void {
    if (this.isSubmitting()) return;
    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const formData = new FormData();
    const body = this.shareBody().trim();
    if (body) {
      formData.append('body', body);
    }

    this.postsService.sharePost(this.post._id, formData).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.shared.emit();
      },
      error: (err) => {
        console.log(err);
        this.isSubmitting.set(false);
        this.errorMessage.set(err?.error?.message ?? 'Something went wrong, try again.');
      },
    });
  }

  close(): void {
    if (this.isSubmitting()) return;
    this.closed.emit();
  }
}
