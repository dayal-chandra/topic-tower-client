import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useState } from "react";
import { updateProfile } from "firebase/auth";
import SocialLogin from "../SocialLogin/SocialLogin";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [photoError, setPhotoError] = useState("");
  const { signUp } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const imgbbApiKey = "a10b3bc996076f4187f96a1ccfaf16f2";

  const onSubmit = (data) => {
    if (!data.photo[0]) {
      setPhotoError("Photo is required");
      return;
    }

    setPhotoError("");
    handleSignIn(data);
  };

  // const handleSignIn = async (data) => {
  //   const { email, password, name, photo } = data;

  //   const imageFile = photo[0];
  //   const formData = new FormData();
  //   formData.append("image", imageFile);

  //   try {
  //     const res = await fetch(
  //       `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
  //       {
  //         method: "POST",
  //         body: formData,
  //       }
  //     );
  //     const result = await res.json();
  //     const photoURL = result.data.display_url;

  //     const userCredential = await signUp(email, password);

  //     await updateProfile(userCredential.user, {
  //       displayName: name,
  //       photoURL,
  //     });

  //     Swal.fire({
  //       position: "center",
  //       icon: "success",
  //       title: "Registration successful!",
  //       showConfirmButton: false,
  //       timer: 1500,
  //     });

  //     navigate("/");
  //   } catch (err) {
  //     console.error("Error signing up:", err);
  //     Swal.fire({
  //       position: "center",
  //       icon: "error",
  //       title: err.message,
  //       showConfirmButton: false,
  //       timer: 1500,
  //     });
  //   }
  // };

  const handleSignIn = async (data) => {
    const { email, password, name, photo } = data;

    const imageFile = photo[0];
    const formData = new FormData();
    formData.append("image", imageFile);

    try {
      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );
      const result = await res.json();
      const photoURL = result.data.display_url;

      // Step 1: Create user
      const userCredential = await signUp(email, password);

      // Step 2: Update profile
      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL,
      });

      // ✅ Step 3: Save user to database here
      const userInfo = {
        name,
        email,
        photoURL,
      };

      await axiosSecure.post("/users", userInfo);
      console.log("User info saved to DB");

      // Step 4: Notify & redirect
      Swal.fire({
        position: "center",
        icon: "success",
        title: "Registration successful!",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/");
    } catch (err) {
      console.error("Error signing up:", err);
      Swal.fire({
        position: "center",
        icon: "error",
        title: err.message,
        showConfirmButton: false,
        timer: 1500,
      });
    }
  };

  return (
    <div className="flex items-center justify-center mt-10">
      <div className="max-w-md w-full bg-white text-black border p-8 rounded-xl shadow-lg space-y-6">
        <h2 className="text-2xl font-semibold text-center">Register</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              placeholder="Your full name"
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2  focus:ring-green-700"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="Your email"
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2  focus:ring-green-700"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
              placeholder="Create password"
              className="mt-1 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-green-700"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Photo
            </label>
            <input
              type="file"
              accept="image/*"
              {...register("photo", { required: true })}
              className="mt-1 w-full border py-2 pl-4 rounded"
            />
            {photoError && (
              <p className="text-red-500 text-sm mt-1">{photoError}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>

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

export default Register;
