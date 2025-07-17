import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router";
import { signInWithEmailAndPassword } from "firebase/auth";

import { useState } from "react";
import { auth } from "../../../firebase/firebase.init";
import SocialLogin from "../SocialLogin/SocialLogin";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signIn } = useAuth();

  const [authError, setAuthError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async ({ email, password }) => {
    setAuthError("");

    try {
      await signIn(email, password);

      Swal.fire({
        position: "center",
        icon: "success",
        title: "Login successful!",
        showConfirmButton: false,
        timer: 1200,
      });

      navigate("/");
    } catch (err) {
      setAuthError(err.message || "Invalid email or password.");

      Swal.fire({
        position: "center",
        icon: "error",
        title: err.message || "Invalid email or password.",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className=" flex items-center justify-center mt-10">
      <div className="max-w-md w-full bg-white border shadow-md rounded-lg p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Welcome Back
          </h2>
          <p className="text-sm text-center text-gray-500">
            Please login to your account
          </p>
        </div>

        {authError && (
          <div className="text-red-600 text-sm text-center">{authError}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="mt-1 w-full px-4 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d8fb78]"
              placeholder="you@example.com"
            />
            {errors.email && (
              <span className="text-sm text-red-600">Email is required</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: true })}
              className="mt-1 w-full px-4 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d8fb78]"
              placeholder="••••••••"
            />
            {errors.password && (
              <span className="text-sm text-red-600">Password is required</span>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-[#d8fb78] text-black py-2 border border-[#d8fb78] rounded-md font-medium hover:bg-transparent transition"
          >
            Login
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-primary font-semibold hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full border-t border-gray-200"></div>
          <span className="px-2 text-sm text-gray-400">or</span>
          <div className="w-full border-t border-gray-200"></div>
        </div>

        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
};

export default Login;
