import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Bell,
  FileText,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { api } from "../../api/axios";

export default function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch {}

    dispatch(logout());
    navigate("/login");
  };

  const menu = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      title: "Employees",
      icon: Users,
      path: "/employees",
    },
    {
      title: "Tasks",
      icon: ClipboardList,
      path: "/tasks",
    },
    {
      title: "Notifications",
      icon: Bell,
      path: "/notifications",
    },
    {
      title: "Reports",
      icon: FileText,
      path: "/reports",
    },
  ];

  return (
    <aside className="w-64 bg-white shadow-md h-screen fixed">

      <div className="text-2xl font-bold p-6 border-b">
        Task Manager
      </div>

      <nav className="p-4">

        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-gray-100"
              }`
            }
          >
            <item.icon size={20} />
            {item.title}
          </NavLink>
        ))}

      </nav>

      <button
        onClick={handleLogout}
        className="absolute bottom-5 left-4 flex items-center gap-3 text-red-600"
      >
        <LogOut />
        Logout
      </button>

    </aside>
  );
}