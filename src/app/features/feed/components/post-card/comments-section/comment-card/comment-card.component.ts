import { Component, EventEmitter, inject, Input, OnInit, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TimeAgoPipe } from '../../../../../../shared/pipes/time-ago-pipe';
import { Comment } from '../../../../../../core/models/comment.interface';
import { CommentReply } from '../../../../../../core/models/reply.interface';
import { CommentsService } from '../../../../../../core/services/comments.service';

@Component({
  selector: 'app-comment-card',
  standalone: true,
  imports: [FormsModule, TimeAgoPipe],
  templateUrl: './comment-card.component.html',
})
export class CommentCardComponent implements OnInit {
  @Input({ required: true }) comment!: Comment;
  @Input({ required: true }) postId!: string;
  @Input({ required: true }) currentUserId!: string;
  @Output() commentDeletionRequested = new EventEmitter<string>();

  private readonly commentsService = inject(CommentsService);

  // Replies state
  commentReplies = signal<CommentReply[]>([]);
  areRepliesVisible = signal(false);
  isLoadingReplies = signal(false);

  // Reply input state
  isReplyComposerVisible = signal(false);
  replyText = signal('');
  selectedReplyImage = signal<File | null>(null);
  replyImagePreview = signal<string | null>(null);
  isSubmittingReply = signal(false);

  // Like state
  isCommentLiked = signal(false);
  commentLikesCount = signal(0);

  // Menu
  isCommentActionsMenuOpen = signal(false);

  // Edit state
  isEditing = signal(false);
  editText = signal('');
  isSavingEdit = signal(false);

  ngOnInit(): void {
    this.commentLikesCount.set(this.comment.likes?.length ?? 0);
    this.isCommentLiked.set(this.comment.likes?.includes(this.currentUserId) ?? false);
  }

  // ── REPLIES ──────────────────────────────────────────────

  toggleRepliesVisibility(): void {
    if (this.areRepliesVisible()) {
      this.areRepliesVisible.set(false);
      return;
    }
    this.loadCommentReplies();
  }

  loadCommentReplies(): void {
    this.isLoadingReplies.set(true);
    this.commentsService.getRepliesForComment(this.postId, this.comment._id).subscribe({
      next: (res) => {
        this.commentReplies.set(res.data.replies);
        this.areRepliesVisible.set(true);
        this.isLoadingReplies.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isLoadingReplies.set(false);
      },
    });
  }

  toggleReplyComposerVisibility(): void {
    this.isReplyComposerVisible.update(isVisible => !isVisible);
  }

  onReplyImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.selectedReplyImage.set(file);
    const reader = new FileReader();
    reader.onload = () => this.replyImagePreview.set(reader.result as string);
    reader.readAsDataURL(file);
  }

  removeSelectedReplyImage(): void {
    this.selectedReplyImage.set(null);
    this.replyImagePreview.set(null);
  }

  submitCommentReply(): void {
    const replyText = this.replyText().trim();
    if (!replyText && !this.selectedReplyImage()) return;

    const formData = new FormData();
    formData.append('content', replyText);
    if (this.selectedReplyImage()) {
      formData.append('image', this.selectedReplyImage()!);
    }

    this.isSubmittingReply.set(true);
    this.commentsService
      .addReply(this.postId, this.comment._id, formData)
      .subscribe({
        next: (res) => {
          this.commentReplies.update(currentReplies => [...currentReplies, res.data.reply]);
          this.areRepliesVisible.set(true);
          this.replyText.set('');
          this.selectedReplyImage.set(null);
          this.replyImagePreview.set(null);
          this.isReplyComposerVisible.set(false);
          this.isSubmittingReply.set(false);
          // update replies count locally
          this.comment.repliesCount++;
        },
        error: (err) => {
          console.log(err);
          this.isSubmittingReply.set(false);
        },
      });
  }

  // ── LIKE ─────────────────────────────────────────────────

  toggleCommentLike(): void {
    // optimistic update
    const wasLiked = this.isCommentLiked();
    this.isCommentLiked.set(!wasLiked);
    this.commentLikesCount.update(currentLikesCount =>
      wasLiked ? currentLikesCount - 1 : currentLikesCount + 1
    );

    this.commentsService.toggleCommentLike(this.postId, this.comment._id).subscribe({
      error: (err) => {
        // revert on failure
        console.log(err);
        this.isCommentLiked.set(wasLiked);
        this.commentLikesCount.update(currentLikesCount =>
          wasLiked ? currentLikesCount + 1 : currentLikesCount - 1
        );
      },
    });
  }

  // ── EDIT ─────────────────────────────────────────────────
  startEditing(): void {
    this.isCommentActionsMenuOpen.set(false);
    this.editText.set(this.comment.content ?? '');
    this.isEditing.set(true);
  }

  cancelEditing(): void {
    this.isEditing.set(false);
  }

  saveEdit(): void {
    const content = this.editText().trim();
    if (!content || this.isSavingEdit()) return;

    this.isSavingEdit.set(true);
    const formData = new FormData();
    formData.append('content', content);

    this.commentsService.updateComment(this.postId, this.comment._id, formData).subscribe({
      next: (res) => {
        this.comment.content = res?.data?.comment?.content ?? content;
        this.isSavingEdit.set(false);
        this.isEditing.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isSavingEdit.set(false);
      },
    });
  }

  // ── DELETE ───────────────────────────────────────────────

  requestCommentDeletion(): void {
    this.commentDeletionRequested.emit(this.comment._id);
    this.isCommentActionsMenuOpen.set(false);
  }

  toggleCommentActionsMenu(): void {
    this.isCommentActionsMenuOpen.update(isOpen => !isOpen);
  }

  // ── REPLY DELETE ─────────────────────────────────────────

  deleteReply(replyId: string): void {
    this.commentsService.deleteComment(this.postId, replyId).subscribe({
      next: () => {
        this.commentReplies.update(currentReplies =>
          currentReplies.filter(reply => reply._id !== replyId)
        );
        this.comment.repliesCount--;
      },
      error: (err) => console.log(err),
    });
  }
}
