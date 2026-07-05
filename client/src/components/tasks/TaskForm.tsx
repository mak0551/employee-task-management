import { useForm } from "react-hook-form";
import Button from "../common/Button";
import Input from "../common/Input";

interface Props {
  employees: any[];
  task?: any;
  onSubmit: (data: FormData) => void;
}

export default function TaskForm({
  employees,
  task,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
  } = useForm({
    defaultValues: task,
  });

  const submit = (data: any) => {
    const formData = new FormData();

    Object.entries(data).forEach(([key, value]) => {
      if (key === "attachment") {
        if (value instanceof FileList && value.length > 0) {
          formData.append("attachment", value[0]);
        }
      } else {
        formData.append(key, value as string);
      }
    });

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(submit)}>

      <Input
        label="Title"
        {...register("title")}
      />

      <Input
        label="Description"
        {...register("description")}
      />

      <div className="mb-4">

        <label>Priority</label>

        <select
          {...register("priority")}
          className="w-full border p-2 rounded"
        >
          <option value="LOW">Low</option>
          <option value="MEDIUM">Medium</option>
          <option value="HIGH">High</option>
        </select>

      </div>

      <div className="mb-4">

        <label>Status</label>

        <select
          {...register("status")}
          className="w-full border p-2 rounded"
        >
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">
            In Progress
          </option>
          <option value="COMPLETED">
            Completed
          </option>
        </select>

      </div>

      <Input
        type="date"
        label="Start Date"
        {...register("startDate")}
      />

      <Input
        type="date"
        label="Due Date"
        {...register("dueDate")}
      />

      <div className="mb-4">

        <label>Assign Employee</label>

        <select
          {...register("assignedToId")}
          className="w-full border rounded p-2"
        >
          {employees.map((emp) => (
            <option
              key={emp.id}
              value={emp.id}
            >
              {emp.fullName}
            </option>
          ))}
        </select>

      </div>

      <input
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        {...register("attachment")}
      />

      <Button className="mt-5 w-full">
        Save Task
      </Button>

    </form>
  );
}