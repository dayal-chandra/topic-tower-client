import React, { useEffect, useState } from "react";
import axios from "axios";
import useAuth from "../../../hooks/useAuth";

const MyProfile = () => {
  const { user } = useAuth();
  const [recentPosts, setRecentPosts] = useState([
    { _id: 1, title: "First Post" },
    { _id: 2, title: "Second Post" },
    { _id: 3, title: "Third Post" },
  ]);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const res = await axios.get(`/api/users/${user?.email}`);
      setUserInfo(res.data);
    };

    const fetchPosts = async () => {
      const res = await axios.get(`/api/posts?email=${user?.email}&limit=3`);
      setRecentPosts(res.data);
    };

    if (user?.email) {
      fetchUserData();
      fetchPosts();
    }
  }, [user]);

  if (!userInfo) return <div>Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-6">
        <img
          src={user.photoURL}
          alt="Profile"
          className="w-24 h-24 rounded-full shadow"
        />
        <div>
          <h2 className="text-2xl font-bold">{user.displayName}</h2>
          <p className="text-gray-600">{user.email}</p>

          <div className="mt-2 flex gap-3">
            <span className="inline-block bg-amber-400 text-white px-3 py-1 rounded-full text-sm">
              🥉 Bronze Badge
            </span>

            {userInfo?.isMember && (
              <span className="inline-block bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">
                🥇 Gold Badge
              </span>
            )}
          </div>
        </div>
      </div>

      {/* <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4">📝 My Recent Posts</h3>
        {recentPosts.length ? (
          <ul className="space-y-4">
            {(recentPosts || []).map((post) => (
              <li key={post._id} className="border p-4 rounded shadow">
                <h4 className="text-lg font-bold">{post.title}</h4>
                <p className="text-gray-600 text-sm">{post.description}</p>
                <div className="text-xs text-gray-400 mt-1">
                  Tags: {post.tags?.join(", ")}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No posts found.</p>
        )}
      </div> */}
    </div>
  );
};

export default MyProfile;
