import { Pencil, Trash2 } from "lucide-react";

interface Props {
  tasks: any[];
  onEdit: (task: any) => void;
  onDelete: (task: any) => void;
  onStatusChange: (id: number, status: string) => void;
  role: "ADMIN" | "EMPLOYEE";
}

export default function TaskTable({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  role,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-4">Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Employee</th>
            <th>Due</th>
            {role === "ADMIN" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-b">
              <td className="p-4">{task.title}</td>

              <td>
                <span
                  className={`px-2 py-1 rounded text-white text-xs ${
                    task.priority === "HIGH"
                      ? "bg-red-500"
                      : task.priority === "MEDIUM"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                  }`}
                >
                  {task.priority}
                </span>
              </td>

              <td>
                {role === "EMPLOYEE" ? (
                  <select
                    value={task.status}
                    disabled={task.status === "COMPLETED"}
                    onChange={(e) => onStatusChange(task.id, e.target.value)}
                  >
                    {task.status === "PENDING" && (
                      <>
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                      </>
                    )}

                    {task.status === "IN_PROGRESS" && (
                      <>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                      </>
                    )}

                    {task.status === "COMPLETED" && (
                      <option value="COMPLETED">Completed</option>
                    )}
                  </select>
                ) : (
                  <span
                    className={`px-2 py-1 rounded text-white text-xs ${
                      task.status === "COMPLETED"
                        ? "bg-green-600"
                        : task.status === "IN_PROGRESS"
                          ? "bg-blue-600"
                          : "bg-gray-500"
                    }`}
                  >
                    {task.status}
                  </span>
                )}
              </td>

              <td>{task.assignedTo.fullName}</td>

              <td>{new Date(task.dueDate).toLocaleDateString()}</td>

              <td>
                {role === "ADMIN" && (
                  <div className="flex gap-3">
                    <>
                      <button onClick={() => onEdit(task)}>
                        <Pencil size={18} />
                      </button>

                      <button onClick={() => onDelete(task)}>
                        <Trash2 size={18} />
                      </button>
                    </>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
