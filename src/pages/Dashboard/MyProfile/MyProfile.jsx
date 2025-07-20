import React, { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaMedal } from "react-icons/fa";

const MyProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [dbUser, setDbUser] = useState(null);

  useEffect(() => {
    if (user?.email) {
      axiosSecure
        .get(`/users/${user.email}`)
        .then((res) => {
          setDbUser(res.data);
        })
        .catch((err) => {
          console.error("Failed to fetch user info:", err.message);
        });
    }
  }, [user?.email, axiosSecure]);

  if (!user || !dbUser)
    return <p className="text-center">Loading profile...</p>;

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6 mt-10 text-center">
      <img
        src={user.photoURL || "https://i.ibb.co/JmYQ6Gf/avatar.png"}
        alt="Profile"
        className="w-24 h-24 rounded-full mx-auto border-4 border-green-600"
      />
      <h2 className="text-xl font-semibold mt-4">
        {user.displayName || "No Name"}
      </h2>
      <p className="text-gray-600">{user.email}</p>

      <div className="mt-4 flex items-center justify-center gap-2">
        {dbUser.member ? (
          <>
            <FaMedal className="text-yellow-500 text-2xl" />
            <span className="font-semibold text-yellow-600">Gold Member</span>
          </>
        ) : (
          <>
            <FaMedal className="text-gray-500 text-2xl" />
            <span className="font-semibold text-gray-600">Bronze Member</span>
          </>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
