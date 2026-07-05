import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "react-toastify";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} from "../../api/task";

import { getEmployees } from "../../api/employee";

import TaskTable from "../../components/tasks/TaskTable";
import TaskForm from "../../components/tasks/TaskForm";

import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import SearchInput from "../../components/common/SearchInput";
import Pagination from "../../components/common/Pagination";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);

  const [editingTask, setEditingTask] = useState<any>(null);

  const [selectedTask, setSelectedTask] = useState<any>(null);

  const [deleteModal, setDeleteModal] = useState(false);

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const { user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    loadTasks();
    loadEmployees();
  }, [search, page]);

  const loadTasks = async () => {
    try {
      setLoading(true);

      const res = await getTasks({
        search,
        page,
        limit: 10,
      });

      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPages);
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const loadEmployees = async () => {
    try {
      const res = await getEmployees({
        limit: 1000,
      });

      setEmployees(res.data.employees);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSubmit = async (formData: FormData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, formData);

        toast.success("Task Updated");
      } else {
        await createTask(formData);

        toast.success("Task Created");
      }

      setOpen(false);
      loadTasks();
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await updateTaskStatus(id, status);

      loadTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(selectedTask.id);

      toast.success("Task Deleted");

      setDeleteModal(false);

      loadTasks();
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  if (loading || !user) return <Loader />;

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Tasks</h1>

        {user?.role === "ADMIN" && (
          <Button
            onClick={() => {
              setEditingTask(null);
              setOpen(true);
            }}
          >
            <Plus size={18} />
            Add Task
          </Button>
        )}
      </div>

      <div className="mb-6">
        <SearchInput value={search} onChange={setSearch} />
      </div>

      <TaskTable
        tasks={tasks}
        role={user?.role}
        onEdit={(task: any) => {
          setEditingTask(task);
          setOpen(true);
        }}
        onDelete={(task: any) => {
          setSelectedTask(task);
          setDeleteModal(true);
        }}
        onStatusChange={handleStatusChange}
      />

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      <Modal
        open={open}
        title={editingTask ? "Edit Task" : "Create Task"}
        onClose={() => setOpen(false)}
      >
        <TaskForm
          employees={employees}
          task={editingTask}
          onSubmit={handleSubmit}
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
