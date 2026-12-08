import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationsService } from '../../../app/core/services/notifications.service';
import { NotificationStateService } from '../../core/services/notification-state.service';
import { UserNotification } from '../../core/models/notification.interface';

import { TimeAgoPipe } from '../../shared/pipes/time-ago-pipe';

type NotificationTab = 'all' | 'unread';
@Component({
  selector: 'app-notification',
  imports: [RouterLink,TimeAgoPipe],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent implements OnInit{
  private readonly notificationsService = inject(NotificationsService);
  private readonly notificationStateService = inject(NotificationStateService);

  notifications = signal<UserNotification[]>([]);
  activeNotificationTab = signal<NotificationTab>('all');
  isLoadingNotifications = signal(false);
  isLoadingMoreNotifications = signal(false);
  isMarkingAllNotificationsAsRead = signal(false);
  unreadNotificationCount = this.notificationStateService.unreadCount;

  private currentNotificationPage = 1;
  private readonly notificationsPageSize = 10;
  hasMoreNotifications = signal(false);

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.isLoadingNotifications.set(true);
    this.currentNotificationPage = 1;
    const isUnreadTabActive = this.activeNotificationTab() === 'unread';

    this.notificationsService
      .getNotifications(isUnreadTabActive, this.currentNotificationPage, this.notificationsPageSize)
      .subscribe({
        next: (res) => {
          this.notifications.set(res.data.notifications);
          this.hasMoreNotifications.set(
            res.meta.pagination.currentPage < res.meta.pagination.numberOfPages
          );
          this.isLoadingNotifications.set(false);
        },
        error: (err) => {
          console.log(err);
          this.isLoadingNotifications.set(false);
        },
      });
  }

  loadMoreNotifications(): void {
    this.isLoadingMoreNotifications.set(true);
    this.currentNotificationPage++;
    const isUnreadTabActive = this.activeNotificationTab() === 'unread';

    this.notificationsService
      .getNotifications(
        isUnreadTabActive,
        this.currentNotificationPage,
        this.notificationsPageSize
      )
      .subscribe({
        next: (res) => {
          this.notifications.update(currentNotifications => [
            ...currentNotifications,
            ...res.data.notifications,
          ]);
          this.hasMoreNotifications.set(
            res.meta.pagination.currentPage < res.meta.pagination.numberOfPages
          );
          this.isLoadingMoreNotifications.set(false);
        },
        error: (err) => {
          console.log(err);
          this.isLoadingMoreNotifications.set(false);
        },
      });
  }

  selectNotificationTab(tab: NotificationTab): void {
    this.activeNotificationTab.set(tab);
    this.loadNotifications();
  }

  markNotificationAsRead(notification: UserNotification): void {
    if (notification.isRead) return;

    this.notificationsService
      .markNotificationAsRead(notification._id)
      .subscribe({
        next: () => {
          // Update locally — no re-fetch needed
          this.notifications.update(currentNotifications =>
            currentNotifications.map(currentNotification =>
              currentNotification._id === notification._id
                ? { ...currentNotification, isRead: true }
                : currentNotification
            )
          );
          this.notificationStateService.decrementCount();
        },
        error: (err) => console.log(err),
      });
  }

  markAllNotificationsAsRead(): void {
    this.isMarkingAllNotificationsAsRead.set(true);
    this.notificationsService.markAllNotificationsAsRead().subscribe({
      next: () => {
        this.notifications.update(currentNotifications =>
          currentNotifications.map(notification => ({ ...notification, isRead: true }))
        );
        this.notificationStateService.resetCount();
        this.isMarkingAllNotificationsAsRead.set(false);
      },
      error: (err) => {
        console.log(err);
        this.isMarkingAllNotificationsAsRead.set(false);
      },
    });
  }

  // ─── HELPERS ──────────────────────────────────────────────

  getNotificationIcon(notificationType: string): string {
    const icons: Record<string, string> = {
      like:    'fa-solid fa-thumbs-up text-blue-500',
      comment: 'fa-solid fa-comment text-green-500',
      share:   'fa-solid fa-share-nodes text-purple-500',
      follow:  'fa-solid fa-user-plus text-mainColor',
    };
    return icons[notificationType] ?? 'fa-solid fa-bell text-gray-400';
  }

  getNotificationMessage(notificationType: string): string {
    const messages: Record<string, string> = {
      like:    'liked your post',
      comment: 'commented on your post',
      share:   'shared your post',
      follow:  'started following you',
    };
    return messages[notificationType] ?? '';
  }


}
