import React, { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaMedal } from "react-icons/fa";
import Loading from "../../../components/Loading/Loading";
import useUserPosts from "../../../hooks/useUserPosts";
import { Link } from "react-router";

const MyProfile = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [dbUser, setDbUser] = useState(null);
  const { data: recentPosts = [], isLoading } = useUserPosts(user?.email);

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

  if (!user || !dbUser) return <Loading></Loading>;

  return (
    <div>
      <div className="max-w-md mx-auto bg-gradient-to-r from-blue-100 to-green-100 text-black shadow-md rounded-xl p-6 mt-10 text-center">
        <img
          src={user.photoURL || "https://i.ibb.co/JmYQ6Gf/avatar.png"}
          alt="Profile"
          className="w-24 h-24 object-cover rounded-full mx-auto border-4 border-green-600"
        />
        <h2 className="text-xl font-semibold mt-4">
          {user.displayName || "No Name"}
        </h2>
        <p className="text-gray-600">{user.email}</p>

        <div className="mt-4 flex items-center justify-center gap-2">
          {dbUser.role === "member" ? (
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

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-3">Recent Posts</h3>

        {isLoading ? (
          <p>Loading...</p>
        ) : recentPosts.length > 0 ? (
          <div className="flex flex-col gap-5">
            {recentPosts.map((post) => (
              <Link key={post._id} to={`/post-details/${post._id}`}>
                <div className="border p-4 rounded-lg shadow">
                  <h4 className="font-bold text-lg">{post.title}</h4>
                  <p className="text-gray-600 text-sm">
                    {post.description.slice(0, 100)}...
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No recent posts found.</p>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
