export interface UserNotification {
    _id:        string;
    recipient:  NotificationActor;
    actor:      NotificationActor;
    type:       string;
    entityType: string;
    entityId:   string;
    isRead:     boolean;
    createdAt:  Date;
    entity:     NotificationEntity;
}

export interface NotificationActor {
    _id:       string;
    name:      string;
    photo:     string;
    username?: string;
}

export interface NotificationEntity {
    _id:           string;
    body:          string;
    image:         string;
    user:          string;
    commentsCount: number;
    topComment:    NotificationTopComment | null;
    sharesCount:   number;
    likesCount:    number;
    isShare:       boolean;
    id:            string;
}

export interface NotificationTopComment {
    _id:            string;
    content:        string;
    commentCreator: NotificationActor;
    post:           string;
    parentComment:  null;
    likes:          any[];
    createdAt:      Date;
}

