import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { z } from "zod";
import useAuthStore from "../stores/authStore";
import * as authApi from "../api/auth";
import { useState } from "react";

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type AuthFormData = z.infer<typeof authSchema>;

const AuthForm = ({ mode }: { mode: "login" | "signup" }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
  });

  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const onSubmit = async (data: AuthFormData) => {
    setLoading(true);
    setApiError(null);
    try {
      if (mode === "login") {
        const res = await authApi.login(data.email, data.password);
        login(res.token);
        console.log(`User logged in.`);
        navigate("/");
      } else {
        await authApi.signup(data.email, data.password);
        navigate("/login");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setApiError(err.message);
      } else {
        setApiError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-24">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mx-auto shadow-md rounded-xl p-6 space-y-4 max-w-[400px]"
      >
        <h2 className="text-xl font-bold text-center">
          {mode === "login" ? "Login" : "Sign Up"}
        </h2>

        {apiError && <p className="text-red-500 text-center">{apiError}</p>}

        <input
          {...register("email")}
          placeholder="Email"
          className="w-full p-2 border rounded"
        />
        {errors.email && (
          <span className="text-red-500 text-sm ml-2">
            {errors.email.message}
          </span>
        )}

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded"
        />
        {errors.password && (
          <span className="text-red-500 text-sm ml-2">
            {errors.password.message}
          </span>
        )}
        {mode == "login" && (
          <div className="flex justify-between w-full">
            <Link
              to="/signup"
              className="text-sm text-blue-500 hover:underline"
            >
              Signup
            </Link>

            <Link
              to="/forgot-password"
              className="text-sm text-blue-500 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
        )}

        {mode == "signup" && (
          <div className="flex justify-between w-full">
            <Link to="/login" className="text-sm text-blue-500 hover:underline">
              Login instead?
            </Link>
          </div>
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={loading}
        >
          {loading
            ? mode === "login"
              ? "Logging in..."
              : "Signing up..."
            : mode === "login"
            ? "Login"
            : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default AuthForm;
