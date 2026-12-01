
"use client";

import { useState } from "react";

export interface HealthNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  category?: "general" | "appointment" | "record" | "security";
}

interface NotificationPanelProps {
  notifications: HealthNotification[];
  onMarkAsRead?: (id: string) => void;
  onMarkAllAsRead?: () => void;
  onNotificationClick?: (notification: HealthNotification) => void;
  className?: string;
}

export default function NotificationPanel({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onNotificationClick,
  className = "",
}: NotificationPanelProps) {
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const visibleNotifications =
    filter === "unread"
      ? notifications.filter((notification) => !notification.read)
      : notifications;

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  function handleNotificationClick(
    notification: HealthNotification
  ) {
    if (!notification.read) {
      onMarkAsRead?.(notification.id);
    }

    onNotificationClick?.(notification);
  }

  return (
    <section
      aria-label="Notifications"
      className={`w-full overflow-hidden rounded-2xl border border-[#e6ece9] bg-white ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf1ef] p-4 sm:p-5">
        <div>
          <h2 className="text-base font-semibold text-[#203632]">
            Notifications
          </h2>
          <p className="mt-1 text-xs text-[#82918a]">
            {unreadCount} unread
          </p>
        </div>

        {unreadCount > 0 && onMarkAllAsRead && (
          <button
            type="button"
            onClick={onMarkAllAsRead}
            className="text-xs font-semibold text-[#087e75] hover:text-[#065f58]"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="flex gap-2 border-b border-[#edf1ef] px-4 py-3">
        <button
          type="button"
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
          className={`rounded-lg px-3 py-2 text-xs font-medium ${
            filter === "all"
              ? "bg-[#eaf5f0] text-[#087e75]"
              : "text-[#82918a] hover:bg-[#f5f8f6]"
          }`}
        >
          All
        </button>

        <button
          type="button"
          onClick={() => setFilter("unread")}
          aria-pressed={filter === "unread"}
          className={`rounded-lg px-3 py-2 text-xs font-medium ${
            filter === "unread"
              ? "bg-[#eaf5f0] text-[#087e75]"
              : "text-[#82918a] hover:bg-[#f5f8f6]"
          }`}
        >
          Unread
        </button>
      </div>

      <div className="max-h-[420px] overflow-y-auto">
        {visibleNotifications.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-[#f2f7f4] text-xl text-[#82918a]">
              ✓
            </div>

            <p className="mt-3 text-sm font-semibold text-[#31594d]">
              {filter === "unread"
                ? "You're all caught up"
                : "No notifications yet"}
            </p>

            <p className="mt-1 text-xs text-[#82918a]">
              New notifications will appear here when available.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#edf1ef]">
            {visibleNotifications.map((notification) => (
              <li key={notification.id}>
                <button
                  type="button"
                  onClick={() => handleNotificationClick(notification)}
                  className={`flex w-full gap-3 p-4 text-left transition-colors hover:bg-[#f8faf9] ${
                    !notification.read ? "bg-[#f5faf7]" : ""
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                      notification.read
                        ? "bg-transparent"
                        : "bg-[#087e75]"
                    }`}
                    aria-hidden="true"
                  />

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#29443c]">
                      {notification.title}
                    </span>

                    <span className="mt-1 block text-xs leading-relaxed text-[#71817b]">
                      {notification.message}
                    </span>

                    <span className="mt-2 block text-[10px] text-[#9aa69f]">
                      {notification.createdAt}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
