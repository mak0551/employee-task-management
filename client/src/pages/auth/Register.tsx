import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/auth.schema";
import type { RegisterFormData } from "../../schemas/auth.schema";
import { api } from "../../api/axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "EMPLOYEE",
    },
  });

  const role = watch("role");

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await api.post("/auth/register", data);

      toast.success("Registration Successful");

      navigate("/login");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-xl shadow-lg w-[500px]"
      >
        <h1 className="text-3xl font-bold text-center mb-8">Register</h1>

        <div className="mb-4">
          <label>Full Name</label>

          <input
            {...register("fullName")}
            className="w-full border rounded-lg p-3 mt-2"
          />

          <p className="text-red-500 text-sm">{errors.fullName?.message}</p>
        </div>

        <div className="mb-4">
          <label>Email</label>

          <input
            {...register("email")}
            className="w-full border rounded-lg p-3 mt-2"
          />

          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

        <div className="mb-4">
          <label>Password</label>

          <input
            type="password"
            {...register("password")}
            className="w-full border rounded-lg p-3 mt-2"
          />

          <p className="text-red-500 text-sm">{errors.password?.message}</p>
        </div>

        <div className="mb-4">
          <label>Confirm Password</label>

          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full border rounded-lg p-3 mt-2"
          />

          <p className="text-red-500 text-sm">
            {errors.confirmPassword?.message}
          </p>
        </div>

        <div className="mb-4">
          <label>Role</label>

          <select
            {...register("role")}
            className="w-full border rounded-lg p-3 mt-2"
          >
            <option value="EMPLOYEE">Employee</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        {role === "EMPLOYEE" && (
          <>
            <div className="mb-4">
              <label>Department</label>

              <input
                {...register("department")}
                className="w-full border rounded-lg p-3 mt-2"
              />
            </div>

            <div className="mb-4">
              <label>Designation</label>

              <input
                {...register("designation")}
                className="w-full border rounded-lg p-3 mt-2"
              />
            </div>
          </>
        )}

        <button
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white p-3 rounded-lg mt-4 hover:bg-blue-700"
        >
          {isSubmitting ? "Please Wait..." : "Register"}
        </button>

        <p className="text-center mt-5">
          Already have an account?
          <Link to="/login" className="text-blue-600 ml-2">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
