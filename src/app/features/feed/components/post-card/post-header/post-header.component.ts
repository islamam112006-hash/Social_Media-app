import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from '../../../../../core/models/post.interface';
import { TimeAgoPipe } from '../../../../../shared/pipes/time-ago-pipe';

@Component({
  selector: 'app-post-header',
  imports: [TimeAgoPipe],
  templateUrl: './post-header.component.html',
  styleUrl: './post-header.component.css',
})
export class PostHeaderComponent {
  @Input({ required: true }) post!: Post;
  @Output() editRequested = new EventEmitter<Post>();
  @Output() deleteRequested = new EventEmitter<Post>();

  readonly currentUserId =
    JSON.parse(localStorage.getItem('user') || '{}')._id ?? '';

  isPostActionsMenuOpen = false;

  get isMyPost(): boolean {
    return !!this.currentUserId && this.post.user?._id === this.currentUserId;
  }

  togglePostActionsMenu(): void {
    this.isPostActionsMenuOpen = !this.isPostActionsMenuOpen;
  }

  requestEdit(): void {
    this.isPostActionsMenuOpen = false;
    this.editRequested.emit(this.post);
  }

  requestDelete(): void {
    this.isPostActionsMenuOpen = false;
    this.deleteRequested.emit(this.post);
  }
}
