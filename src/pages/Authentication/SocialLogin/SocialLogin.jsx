import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router";
import { useState } from "react";
import useAuth from "../../../hooks/useAuth";

const SocialLogin = () => {
  const { googleLogin } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    setError("");
    try {
      await googleLogin();
      navigate("/");
    } catch (err) {
      setError("Google login failed. Please try again.");
    }
  };

  return (
    <div className="space-y-3">
      {error && <p className="text-sm text-red-600 text-center">{error}</p>}

      <button
        onClick={handleGoogleSignIn}
        className="w-full flex items-center justify-center gap-3 border border-gray-300 py-2 rounded-md text-black hover:text-white hover:bg-green-700 transition"
      >
        <FcGoogle className="text-xl" />
        <span className="text-sm font-medium ">Continue with Google</span>
      </button>
    </div>
  );
};

export default SocialLogin;
