export interface CommentReply {
    _id:            string;
    content:        string;
    commentCreator: ReplyAuthor;
    post:           string;
    parentComment:  string;
    likes:          any[];
    createdAt:      Date;
    likesCount:     number;
    isReply:        boolean;
    id:             string;
}

export interface ReplyAuthor {
    _id:            string;
    name:           string;
    username:       string;
    photo:          string;
    followersCount: number;
    followingCount: number;
    bookmarksCount: number;
    id:             string;
}