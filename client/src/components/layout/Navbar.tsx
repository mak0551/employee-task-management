import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { getNotifications } from "../../api/notification";

export default function Navbar() {
  const { user } = useSelector((state: RootState) => state.auth);
  const [count, setCount] = useState(0);

  useEffect(() => {
    loadCount();
  }, []);

  const loadCount = async () => {
    const res = await getNotifications();

    const unread = res.data.notifications.filter((n: any) => !n.isRead);

    setCount(unread.length);
  };

  return (
    <header className="bg-white shadow-sm px-8 h-16 flex items-center justify-between">
      <h2 className="text-xl font-semibold">Employee Task Management</h2>

      <div className="flex items-center gap-6">
        <div className="relative">
          <Bell />

          {count > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex justify-center items-center">
              {count}
            </span>
          )}
        </div>

        <div className="text-right">
          <h3>{user?.fullName}</h3>

          <p>{user?.role}</p>
        </div>
      </div>
    </header>
  );
}
