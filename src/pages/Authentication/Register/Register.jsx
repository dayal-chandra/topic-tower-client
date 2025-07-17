import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { updateProfile } from "firebase/auth";
import useAuth from "../../../hooks/useAuth";
import SocialLogin from "../SocialLogin/SocialLogin";

const Register = () => {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ name, photo, email, password }) => {
    setAuthError("");
    try {
      const result = await signUp(email, password);
      await updateProfile(result.user, {
        displayName: name,
        photoURL: photo,
      });
      navigate("/");
    } catch (error) {
      setAuthError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-center text-gray-800">
            Create an Account
          </h2>
          <p className="text-sm text-center text-gray-500">
            Please register to continue
          </p>
        </div>

        {authError && (
          <div className="text-red-600 text-sm text-center">{authError}</div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="mt-1 w-full px-4 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d8fb78]"
              placeholder="Your name"
            />
            {errors.name && (
              <span className="text-sm text-red-600">Name is required</span>
            )}
          </div>

          {/* Photo URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Photo URL
            </label>
            <input
              type="text"
              {...register("photo", { required: true })}
              className="mt-1 w-full px-4 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d8fb78]"
              placeholder="https://example.com/photo.jpg"
            />
            {errors.photo && (
              <span className="text-sm text-red-600">
                Photo URL is required
              </span>
            )}
          </div>

          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: true, minLength: 6 })}
              className="mt-1 w-full px-4 py-2 border text-gray-600 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#d8fb78]"
              placeholder="••••••••"
            />
            {errors.password?.type === "required" && (
              <span className="text-sm text-red-600">Password is required</span>
            )}
            {errors.password?.type === "minLength" && (
              <span className="text-sm text-red-600">
                Password must be at least 6 characters
              </span>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#d8fb78] text-black py-2 border border-[#d8fb78] rounded-md font-medium hover:bg-transparent transition"
          >
            Register
          </button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-full border-t border-gray-200"></div>
          <span className="px-2 text-sm text-gray-400">or</span>
          <div className="w-full border-t border-gray-200"></div>
        </div>

        <SocialLogin />
      </div>
    </div>
  );
};

export default Register;
