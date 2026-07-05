import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/auth.schema";
import type { LoginFormData } from "../../schemas/auth.schema";
import { api } from "../../api/axios";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await api.post("/auth/login", data);

      dispatch(loginSuccess(res.data.user));

      toast.success("Login Successful");

      navigate("/dashboard");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-xl p-8 w-[420px]"
      >
        <h1 className="text-3xl font-bold text-center mb-8">Login</h1>

        <div className="mb-5">
          <label>Email</label>

          <input
            {...register("email")}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Enter Email"
          />

          <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
        </div>

        <div className="mb-5">
          <label>Password</label>

          <input
            type="password"
            {...register("password")}
            className="w-full border rounded-lg p-3 mt-2"
            placeholder="Enter Password"
          />

          <p className="text-red-500 text-sm mt-1">
            {errors.password?.message}
          </p>
        </div>

        <div className="flex justify-between mb-6">
          <label className="flex gap-2">
            <input type="checkbox" {...register("rememberMe")} />
            Remember Me
          </label>
        </div>

        <button
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700"
        >
          {isSubmitting ? "Please Wait..." : "Login"}
        </button>

        <p className="text-center mt-5">
          Don't have an account?
          <Link to="/register" className="text-blue-600 ml-2">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
