import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import StatCard from "../../components/dashboard/StatCard";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";
import { CheckCircle, ClipboardList, Clock, Users } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!user) return;

    const fetchDashboard = async () => {
      try {
        const endpoint =
          user.role === "ADMIN" ? "/dashboard/admin" : "/dashboard/employee";

        const res = await api.get(endpoint);

        setStats(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchDashboard();
  }, [user]);
  
  if (!stats) return <h2>Loading...</h2>;

  return (
    <>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <StatCard
        title="Employees"
        value={stats.totalEmployees}
        icon={<Users size={30} />}
      />

      <StatCard
        title="Tasks"
        value={stats.totalTasks}
        icon={<ClipboardList size={30} />}
      />

      <StatCard
        title="Completed"
        value={stats.completedTasks}
        icon={<CheckCircle size={30} />}
      />

      <StatCard
        title="Pending"
        value={stats.pendingTasks}
        icon={<Clock size={30} />}
      />
    </>
  );
}
