import { Component, ElementRef, inject, output, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmojiPickerComponent } from './emoji-picker/emoji-picker.component';
import { PostsService } from '../../../../core/services/posts.service';

interface CurrentUserData {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

@Component({
  selector: 'app-create-post',
  imports: [FormsModule, EmojiPickerComponent],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css',
})
export class CreatePostComponent {
  private readonly postsService = inject(PostsService);
  // emit new post to parent feed component
  postCreated = output<any>();

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  // User
  currentUser = signal<CurrentUserData | null>(null);

  // Form state
  postBody = signal('');
  postPrivacy = signal<'public' | 'following' | 'only_me'>('public');
  selectedPostImage = signal<File | null>(null);
  postImagePreview = signal<string | null>(null);

  // UI state
  isPrivacyDropdownOpen = signal(false);
  isEmojiPickerOpen = signal(false);
  isPublishingPost = signal(false);

  readonly privacyOptions = [
    { value: 'public',    label: 'Public',    icon: 'fa-globe' },
    { value: 'following', label: 'Followers', icon: 'fa-user-group' },
    { value: 'only_me',    label: 'Only me',   icon: 'fa-lock' },
  ] as const;

  toggleEmojiPickerVisibility(): void {
    this.isEmojiPickerOpen.update(isOpen => !isOpen);
  }
  
  togglePrivacyDropdownVisibility(): void {
    this.isPrivacyDropdownOpen.update(isOpen => !isOpen);
  }
  get selectedPrivacyOption() {
    return this.privacyOptions.find(
      privacyOption => privacyOption.value === this.postPrivacy()
    ) ?? this.privacyOptions[0];
  }

  get canPublishPost(): boolean {
    return this.postBody().trim().length > 0 || this.selectedPostImage() !== null;
  }

  ngOnInit(): void {
    const serializedCurrentUser = localStorage.getItem('user');
    if (serializedCurrentUser) {
      this.currentUser.set(JSON.parse(serializedCurrentUser));
    }
  }

  selectPostPrivacy(privacyOptionValue: 'public' | 'following' | 'only_me'): void {
    this.postPrivacy.set(privacyOptionValue);
    this.isPrivacyDropdownOpen.set(false);
  }

  appendEmojiToPost(emoji: string): void {
    this.postBody.update(currentPostBody => currentPostBody + emoji);
    this.isEmojiPickerOpen.set(false);
  }

  onPostImageSelected(event: Event): void {
    const selectedImageFile = (event.target as HTMLInputElement).files?.[0];
    if (!selectedImageFile) return;
    this.selectedPostImage.set(selectedImageFile);
    const fileReader = new FileReader();
    fileReader.onload = () => this.postImagePreview.set(fileReader.result as string);
    fileReader.readAsDataURL(selectedImageFile);
  }

  removeSelectedPostImage(): void {
    this.selectedPostImage.set(null);
    this.postImagePreview.set(null);
    this.fileInput.nativeElement.value = '';
  }

  publishPost(): void {
    if (!this.canPublishPost || this.isPublishingPost()) return;

    const formData = new FormData();
    formData.append('body', this.postBody());
    formData.append('privacy', this.postPrivacy());
    if (this.selectedPostImage()) {
      formData.append('image', this.selectedPostImage()!);
    }

    this.isPublishingPost.set(true);
    this.postsService.publishPost(formData).subscribe({
      next: (res) => {
        this.postCreated.emit(this.withCurrentUserAsAuthor(res.data.post));
        this.resetPostComposer();
        this.isPublishingPost.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isPublishingPost.set(false);
      },
    });
  }

  // The create endpoint answers with the author as an id, not an object, so the new
  // card would render with a broken avatar and no name until the feed is fetched
  // again. Fill the author (and the counters) in from the user we already have.
  private withCurrentUserAsAuthor(createdPost: any): any {
    const currentUser = this.currentUser();
    if (!currentUser) return createdPost;

    return {
      ...createdPost,
      user: {
        _id: currentUser._id,
        name: currentUser.name,
        username: currentUser.username,
        photo: currentUser.photo,
      },
      likesCount: createdPost.likesCount ?? 0,
      commentsCount: createdPost.commentsCount ?? 0,
      sharesCount: createdPost.sharesCount ?? 0,
      likes: createdPost.likes ?? [],
      isLiked: false,
      bookmarked: false,
    };
  }

  private resetPostComposer(): void {
    this.postBody.set('');
    this.selectedPostImage.set(null);
    this.postImagePreview.set(null);
    this.postPrivacy.set('public');
    this.isEmojiPickerOpen.set(false);
    this.isPrivacyDropdownOpen.set(false);
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
