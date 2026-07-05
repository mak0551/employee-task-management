import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import {
  getEmployees,
  deleteEmployee,
} from "../../api/employee";

import EmployeeTable from "../../components/employees/EmployeeTable";
import EmployeeForm from "../../components/employees/EmployeeForm";

import Modal from "../../components/common/Modal";
import Button from "../../components/common/Button";
import SearchInput from "../../components/common/SearchInput";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import Pagination from "../../components/common/Pagination";
import Loader from "../../components/common/Loader";

import { toast } from "react-toastify";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);

  const [editingEmployee, setEditingEmployee] = useState<any>(null);

  const [deleteModal, setDeleteModal] = useState(false);

  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const totalPages = 5;

  const loadEmployees = async () => {
    try {
      setLoading(true);

      const res = await getEmployees({
        search,
        page,
        limit: 10,
      });

      setEmployees(res.data.employees);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, [search, page]);

  const handleDelete = async () => {
    try {
      await deleteEmployee(selectedEmployee.id);

      toast.success("Employee Deleted");

      setDeleteModal(false);

      loadEmployees();
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Employees</h1>

        <Button
          onClick={() => {
            setEditingEmployee(null);
            setOpen(true);
          }}
        >
          <Plus size={18} />
          Add Employee
        </Button>
      </div>

      <div className="flex justify-between mb-6">
        <SearchInput
          value={search}
          onChange={setSearch}
        />
      </div>

      <EmployeeTable
        employees={employees}
        onEdit={(employee) => {
          setEditingEmployee(employee);
          setOpen(true);
        }}
        onDelete={(employee) => {
          setSelectedEmployee(employee);
          setDeleteModal(true);
        }}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={setPage}
      />

      <Modal
        open={open}
        title={
          editingEmployee
            ? "Edit Employee"
            : "Create Employee"
        }
        onClose={() => setOpen(false)}
      >
        <EmployeeForm
          employee={editingEmployee}
          onSuccess={() => {
            setOpen(false);
            loadEmployees();
          }}
        />
      </Modal>

      <ConfirmDialog
        open={deleteModal}
        onClose={() => setDeleteModal(false)}
        onConfirm={handleDelete}
      />
    </>
  );
}