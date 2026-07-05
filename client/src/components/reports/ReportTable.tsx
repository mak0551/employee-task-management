import type { Report } from "../../types/report";

interface Props {
  reports: Report[];
  type: "completed" | "pending" | "employee";
}

export default function ReportTable({ reports, type }: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 text-left">
          <tr>
            {type === "employee" ? (
              <>
                <th className="p-4">Employee</th>
                <th>Total Tasks</th>
                <th>Completed</th>
                <th>Pending</th>
                <th>Start</th>
                <th>Due</th>
              </>
            ) : (
              <>
                <th className="p-4">Task</th>
                <th>Employee</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Start</th>
                <th>Due</th>
              </>
            )}
          </tr>
        </thead>

        <tbody>
          {reports?.map((item: any) =>
            type === "employee" ? (
              item.assignedTasks?.map((task: any) => (
                <tr key={task.id} className="border-t">
                  <td className="p-4">{item.fullName}</td>
                  <td>{task.title}</td>
                  <td>{task.priority}</td>
                  <td>{task.status}</td>
                  <td>{new Date(task.startDate).toLocaleDateString()}</td>
                  <td>{new Date(task.dueDate).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr key={item.id} className="border-t">
                <td className="p-4">{item.title}</td>
                <td>{item.assignedTo?.fullName}</td>
                <td>{item.priority}</td>
                <td>{item.status}</td>
                <td>{new Date(item.startDate).toLocaleDateString()}</td>
                <td>{new Date(item.dueDate).toLocaleDateString()}</td>
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}
