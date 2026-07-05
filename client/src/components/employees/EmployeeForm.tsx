import { useForm } from "react-hook-form";
import Input from "../common/Input";
import Button from "../common/Button";
import { api } from "../../api/axios";
import { toast } from "react-toastify";

interface Props {
  employee?: any;
  onSuccess: () => void;
}

interface FormData {
  fullName: string;
  email: string;
  password?: string;
  role: "ADMIN" | "EMPLOYEE";
  department: string;
  designation: string;
}

export default function EmployeeForm({
  employee,
  onSuccess,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: employee || {
      role: "EMPLOYEE",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      if (employee) {
        await api.put(`/employees/${employee.id}`, data);

        toast.success("Employee Updated");
      } else {
        await api.post("/employees", data);

        toast.success("Employee Created");
      }

      onSuccess();
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <Input
        label="Full Name"
        {...register("fullName", {
          required: "Name is required",
        })}
        error={errors.fullName?.message}
      />

      <Input
        label="Email"
        {...register("email", {
          required: "Email is required",
        })}
        error={errors.email?.message}
      />

      {!employee && (
        <Input
          label="Password"
          type="password"
          {...register("password", {
            required: "Password is required",
          })}
          error={errors.password?.message}
        />
      )}

      <div className="mb-4">
        <label>Role</label>

        <select
          {...register("role")}
          className="w-full border rounded-lg p-2"
        >
          <option value="EMPLOYEE">Employee</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>

      <Input
        label="Department"
        {...register("department")}
      />

      <Input
        label="Designation"
        {...register("designation")}
      />

      <Button
        loading={isSubmitting}
        className="w-full mt-3"
      >
        {employee ? "Update Employee" : "Create Employee"}
      </Button>

    </form>
  );
}