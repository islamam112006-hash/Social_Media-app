import {
  Component, inject, OnInit, signal, ViewChild, ElementRef
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostCardComponent } from '../feed/components/post-card/post-card.component';
import { UsersService } from '../../core/services/users.service';
import { PostsService } from '../../core/services/posts.service';
import { MyProfileData } from '../../core/models/my-profile-data.interface';
import { Post } from '../../core/models/post.interface';
import { PostActionsService } from '../../core/services/post-actions.service';

type ProfileTab = 'posts' | 'saved';
@Component({
  selector: 'app-profile',
  imports: [PostCardComponent, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  // ADD this injection:
  private readonly postActionsService = inject(PostActionsService);
  private readonly route = inject(ActivatedRoute);
  private readonly usersService = inject(UsersService);
  private readonly postsService = inject(PostsService);

  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;
  @ViewChild('coverInput') coverInput!: ElementRef<HTMLInputElement>;

  // State
  isCurrentUserProfile = signal(false);
  isProfileLoading = signal(true);
  activeProfileTab = signal<ProfileTab>('posts');

  // Profile data
  currentUserProfile = signal<MyProfileData | null>(null);
  viewedUserProfile = signal<any>(null);
  currentUserPostsCount = signal(0);

  // Posts
  displayedPosts = signal<Post[]>([]);

  // Follow state
  isFollowingViewedUser = signal(false);

  // Cover state
  hasProfileCover = signal(false);

  // UI
  isUploadingProfilePhoto = signal(false);
  isUploadingProfileCover = signal(false);
  isRemovingProfileCover = signal(false);
  isFollowRequestLoading = signal(false);

  private viewedUserId: string | null = null;

  ngOnInit(): void {
    this.viewedUserId = this.route.snapshot.paramMap.get('id');
    this.isCurrentUserProfile.set(!this.viewedUserId);

    if (this.isCurrentUserProfile()) {
      this.loadCurrentUserProfile();
    } else {
      this.loadViewedUserProfile();
    }
  }

  // ─── MY PROFILE ───────────────────────────────────────────

  loadCurrentUserProfile(): void {
    this.isProfileLoading.set(true);
    this.usersService.getCurrentUserProfile().subscribe({
      next: (res) => {
        this.currentUserProfile.set(res.data.user);
        this.hasProfileCover.set(!!res.data.user.cover);
        this.isProfileLoading.set(false);
        this.loadCurrentUserPosts();
        this.loadBookmarkedPosts();
      },
      error: (err) => {
        console.log(err);
        this.isProfileLoading.set(false);
      },
    });
  }

  loadCurrentUserPosts(): void {
    this.postsService.getCurrentUserPosts().subscribe({
      next: (res) => {
        this.displayedPosts.set(res.data.posts);
        this.currentUserPosts.set(res.data.posts)
        this.currentUserPostsCount.set(res.meta.pagination.total);
      },
      error: (err) => console.log(err),
    });
  }

  loadBookmarkedPosts(): void {
    this.postsService.getBookmarkedPosts().subscribe({
      next: (res) => {
        // stored separately to switch tabs
        this.savedPosts.set(res.data.bookmarks);
      },
      error: (err) => console.log(err),
    });
  }

  savedPosts = signal<Post[]>([]);

  selectProfileTab(tab: ProfileTab): void {
    this.activeProfileTab.set(tab);
    if (tab === 'posts') {
      console.log(tab)
      this.displayedPosts.set(this.currentUserPosts());
    } else {
      console.log(tab)
      this.displayedPosts.set(this.savedPosts());
    }
  }

  // store my posts separately for tab switching
  currentUserPosts = signal<Post[]>([]);

  onPostDeleted(deletedPost: Post): void {
    const wasMyPost = this.currentUserPosts().some(post => post._id === deletedPost._id);

    this.currentUserPosts.update(posts => posts.filter(post => post._id !== deletedPost._id));
    this.savedPosts.update(posts => posts.filter(post => post._id !== deletedPost._id));
    this.displayedPosts.update(posts => posts.filter(post => post._id !== deletedPost._id));

    if (wasMyPost) {
      this.currentUserPostsCount.update(count => Math.max(0, count - 1));
    }
  }

  // ─── FRIEND PROFILE ───────────────────────────────────────

  loadViewedUserProfile(): void {
    this.isProfileLoading.set(true);
    this.usersService.getUserProfileById(this.viewedUserId!).subscribe({
      next: (res) => {
        this.viewedUserProfile.set(res.data.user);
        this.hasProfileCover.set(!!res.data.user.cover);
        // check if already following
        const currentUserId = JSON.parse(localStorage.getItem('user') || '{}')._id;
        this.isFollowingViewedUser.set(res.data.isFollowing ? true : false);
        this.isProfileLoading.set(false);
        this.loadViewedUserPosts();
      },
      error: (err) => {
        console.log(err);
        this.isProfileLoading.set(false);
      },
    });
  }

  loadViewedUserPosts(): void {
    this.usersService.getPostsByUserId(this.viewedUserId!).subscribe({
      next: (res) => this.displayedPosts.set(res.data.posts),
      error: (err) => console.log(err),
    });
  }

  toggleViewedUserFollow(): void {
    this.isFollowRequestLoading.set(true);
    this.usersService.toggleUserFollow(this.viewedUserId!).subscribe({
      next: (res) => {
        this.isFollowingViewedUser.set(res.data.followed);
        this.isFollowRequestLoading.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isFollowRequestLoading.set(false);
      },
    });
  }

  // ─── PHOTO UPLOAD ─────────────────────────────────────────

  onProfilePhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('photo', file);
    this.isUploadingProfilePhoto.set(true);
    this.usersService.uploadProfilePhoto(formData).subscribe({
      next: (res) => {
        // update local profile photo
        this.currentUserProfile.update(profile =>
          profile ? { ...profile, photo: res.data.user.photo } : profile
        );
        // update localStorage
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        user.photo = res.data.user.photo;
        localStorage.setItem('user', JSON.stringify(user));
        this.isUploadingProfilePhoto.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isUploadingProfilePhoto.set(false);
      },
    });
  }

  // ─── COVER ────────────────────────────────────────────────

  onProfileCoverSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('cover', file);
    this.isUploadingProfileCover.set(true);
    this.usersService.uploadProfileCover(formData).subscribe({
      next: (res) => {
        this.currentUserProfile.update(profile =>
          profile ? { ...profile, cover: res.data.user.cover } : profile
        );
        this.hasProfileCover.set(true);
        this.isUploadingProfileCover.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isUploadingProfileCover.set(false);
      },
    });
  }

  removeProfileCover(): void {
    this.isRemovingProfileCover.set(true);
    this.usersService.deleteProfileCover().subscribe({
      next: () => {
        this.currentUserProfile.update(profile =>
          profile ? { ...profile, cover: '' } : profile
        );
        this.hasProfileCover.set(false);
        this.isRemovingProfileCover.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isRemovingProfileCover.set(false);
      },
    });
  }

  // ─── POST ACTIONS ─────────────────────────────────────────

  togglePostLike(post: Post): void {
    this.postActionsService.toggleLike(post).subscribe({
      error: (err) => console.log(err),
    });
  }
  
  togglePostBookmark(post: Post): void {
    // capture the state BEFORE tap() flips it
    const wasBookmarked = post.bookmarked;
  
    this.postActionsService.toggleSave(post).subscribe({
      next: () => {
        if (!wasBookmarked) {
          // user just bookmarked → add to savedPosts + increment count
          this.savedPosts.update(savedPosts => [post, ...savedPosts]);
          this.currentUserProfile.update(profile => profile ? {
            ...profile,
            bookmarksCount: profile.bookmarksCount + 1
          } : profile);
        } else {
          // user just unbookmarked → remove from savedPosts + decrement count
          this.savedPosts.update(savedPosts =>
            savedPosts.filter(savedPost => savedPost._id !== post._id)
          );
          this.currentUserProfile.update(profile => profile ? {
            ...profile,
            bookmarksCount: profile.bookmarksCount - 1
          } : profile);
        }
      },
      error: (err) => console.log(err),
    });
  }
}
