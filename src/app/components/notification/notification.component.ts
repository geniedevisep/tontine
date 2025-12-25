import { Component, OnInit } from '@angular/core';
import { NotificationService } from '../../services/notification.service';
import { Notification } from '../../models/notification.dto';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {
  notifications: Notification[] = [];
  loading = true;
  currentUserId: number = 1;

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.loading = true;
    this.notificationService.getNotificationsByUser(this.currentUserId).subscribe({
      next: (notifications) => {
        this.notifications = notifications;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur:', err);
        this.loading = false;
      }
    });
  }

  marquerCommeLue(id: number): void {
    this.notificationService.marquerCommeLue(id).subscribe({
      next: () => {
        this.loadNotifications();
      }
    });
  }

  marquerToutesCommeLues(): void {
    this.notificationService.marquerToutesCommeLues(this.currentUserId).subscribe({
      next: () => {
        this.loadNotifications();
      }
    });
  }
}

