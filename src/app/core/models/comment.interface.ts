export interface Comment {
  _id:            string;
  content:        string;
  commentCreator: CommentAuthor;
  post:           string;
  parentComment:  null;
  likes:          any[];
  createdAt:      Date;
  repliesCount:   number;
}

export interface CommentAuthor {
  _id:      string;
  name:     string;
  username: string;
  photo:    string;
}