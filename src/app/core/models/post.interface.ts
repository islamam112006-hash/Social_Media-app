export interface Post {
    _id: string;
    body?: string;
    image?: string;
    privacy: 'public' | 'friends' | 'private';
  
    user: PostAuthor;
  
    likesCount: number;
    commentsCount: number;
    sharesCount: number;
  
    createdAt: string;
  
    bookmarked: boolean;
    isShare: boolean;
    topComment:    PostTopComment;
    likes: string[];
    
    // add this
    isLiked?: boolean;
  }
  export interface PostTopComment {
    _id:            string;
    content:        string;
    commentCreator: PostAuthor;
    post:           string;
    parentComment:  null;
    likes:          any[];
    createdAt:      Date;
}
export interface PostAuthor {
  _id:      string;
  name:     string;
  username: string;
  photo:    string;
}