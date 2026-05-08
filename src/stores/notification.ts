import { defineStore } from 'pinia';
import { NOTIFICATION_TYPES } from '../constants';

export interface Notification {
  id: string;
  type: typeof NOTIFICATION_TYPES[keyof typeof NOTIFICATION_TYPES];
  message: string;
  duration?: number;
  onUndo?: () => void;
  undoLabel?: string;
}

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [] as Notification[],
  }),
  actions: {
    add(notification: Omit<Notification, 'id'>) {
      const id = Math.random().toString(36).substring(2, 9);
      const newNotification = { ...notification, id };
      this.notifications.push(newNotification);
      
      const duration = notification.duration ?? 5000;
      if (duration > 0) {
        setTimeout(() => {
          this.remove(id);
        }, duration);
      }
    },
    remove(id: string) {
      this.notifications = this.notifications.filter((n) => n.id !== id);
    },
    success(message: string) {
      this.add({ type: NOTIFICATION_TYPES.SUCCESS, message });
    },
    error(message: string) {
      this.add({ type: NOTIFICATION_TYPES.ERROR, message });
    },
    warning(message: string) {
      this.add({ type: NOTIFICATION_TYPES.WARNING, message });
    },
    info(message: string) {
      this.add({ type: NOTIFICATION_TYPES.INFO, message });
    }
  },
});
