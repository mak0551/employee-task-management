import type { Employee } from "../../types/Employee";
import { Pencil, Trash2 } from "lucide-react";

interface Props {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (employee: Employee) => void;
}

export default function EmployeeTable({
  employees,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Designation</th>
            <th className="p-4 text-left">Role</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="border-t">
              <td className="p-4">{employee.fullName}</td>
              <td className="p-4">{employee.email}</td>
              <td className="p-4">{employee.department}</td>
              <td className="p-4">{employee.designation}</td>
              <td className="p-4">{employee.role}</td>

              <td className="p-4 flex justify-center gap-3">
                <button onClick={() => onEdit(employee)}>
                  <Pencil className="text-blue-600" size={18} />
                </button>

                <button onClick={() => onDelete(employee)}>
                  <Trash2 className="text-red-600" size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}