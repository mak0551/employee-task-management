import { Bell } from "lucide-react";
import type { Notification } from "../../types/notification";

interface Props {
  notification: Notification;
  onRead: (id: number) => void;
}

export default function NotificationCard({
  notification,
  onRead,
}: Props) {
  return (
    <div
      className={`border rounded-xl p-5 mb-4 shadow-sm cursor-pointer transition ${
        notification.isRead
          ? "bg-white"
          : "bg-blue-50 border-blue-400"
      }`}
      onClick={() => onRead(notification.id)}
    >
      <div className="flex justify-between">

        <div className="flex gap-3">

          <Bell
            className={
              notification.isRead
                ? "text-gray-400"
                : "text-blue-600"
            }
          />

          <div>

            <h3 className="font-semibold">
              {notification.title}
            </h3>

            <p className="text-gray-600 mt-1">
              {notification.message}
            </p>

          </div>

        </div>

        {!notification.isRead && (
          <span className="w-3 h-3 bg-blue-600 rounded-full mt-2"></span>
        )}

      </div>

      <p className="text-xs text-gray-400 mt-3">
        {new Date(notification.createdAt).toLocaleString()}
      </p>
    </div>
  );
}