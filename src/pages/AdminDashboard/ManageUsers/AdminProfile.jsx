import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AdminProfile = () => {
  const { user } = useContext(AuthContext);
  const axiosSecure = useAxiosSecure();

  const { data: stats = {}, isLoading } = useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/stats");
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Admin Profile</h2>
      <div className="flex items-center gap-4">
        <img src={user.photoURL} className="w-20 h-20 rounded-full" />
        <div>
          <p className="text-lg font-semibold">{user.displayName}</p>
          <p>{user.email}</p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-black">
        <div className="bg-blue-100 p-4 rounded">Posts: {stats.postCount}</div>
        <div className="bg-green-100 p-4 rounded">
          Comments: {stats.commentCount}
        </div>
        <div className="bg-purple-100 p-4 rounded">
          Users: {stats.userCount}
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
