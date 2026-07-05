import { useEffect, useState } from "react";
import {
  getNotifications,
  markAllAsRead,
  markAsRead,
} from "../../api/notification";

import NotificationCard from "../../components/notifications/NotificationCard";
import Loader from "../../components/common/Loader";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";

export default function Notifications() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      const res = await getNotifications();
      setNotifications(res.data.notifications);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleRead = async (id: number) => {
    await markAsRead(id);

    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, isRead: true }
          : n
      )
    );
  };

  const handleReadAll = async () => {
    await markAllAsRead();

    setNotifications((prev) =>
      prev.map((n) => ({
        ...n,
        isRead: true,
      }))
    );
  };

  if (loading) return <Loader />;

  return (
    <div>

      <div className="flex justify-between mb-8">

        <h1 className="text-3xl font-bold">
          Notifications
        </h1>

        {notifications.length > 0 && (
          <Button onClick={handleReadAll}>
            Mark All Read
          </Button>
        )}

      </div>

      {notifications.length === 0 ? (
        <EmptyState title="No Notifications Found" />
      ) : (
        notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onRead={handleRead}
          />
        ))
      )}

    </div>
  );
}