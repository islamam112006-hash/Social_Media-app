import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { Comment } from '../core/models/comment.interface';
import { Post } from '../core/models/post.interface';
import { SuggestedUser } from '../core/models/suggestions.interface';

export const appTestProviders = [
  provideHttpClient(),
  provideHttpClientTesting(),
  provideRouter([]),
];

export function createTestPost(): Post {
  const author = {
    _id: 'user-1',
    name: 'Test User',
    username: 'test-user',
    photo: 'imgs/default-profile.png',
  };

  return {
    _id: 'post-1',
    body: 'Test post body',
    privacy: 'public',
    user: author,
    likesCount: 0,
    commentsCount: 0,
    sharesCount: 0,
    createdAt: new Date(0).toISOString(),
    bookmarked: false,
    isShare: false,
    topComment: {
      _id: 'comment-1',
      content: 'Test comment',
      commentCreator: author,
      post: 'post-1',
      parentComment: null,
      likes: [],
      createdAt: new Date(0),
    },
    likes: [],
  };
}

export function createTestComment(): Comment {
  return {
    _id: 'comment-1',
    content: 'Test comment',
    commentCreator: {
      _id: 'user-1',
      name: 'Test User',
      username: 'test-user',
      photo: 'imgs/default-profile.png',
    },
    post: 'post-1',
    parentComment: null,
    likes: [],
    createdAt: new Date(0),
    repliesCount: 0,
  };
}

export function createTestSuggestedUser(): SuggestedUser {
  return {
    _id: 'user-1',
    name: 'Test User',
    username: 'test-user',
    photo: 'imgs/default-profile.png',
    mutualFollowersCount: 0,
    followersCount: 0,
  };
}
