import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { AuthContext } from "../../../contexts/AuthContext";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import AddTag from "./AddTag";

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
  const data = [
    { name: "Posts", value: stats.postCount },
    { name: "Comments", value: stats.commentCount },
    { name: "Users", value: stats.userCount },
  ];

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658"];

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Admin Profile</h2>
      <div className="flex items-center gap-4">
        <img
          src={user.photoURL}
          className="w-20 h-20 object-cover rounded-full"
        />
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

      <h3 className="text-xl font-semibold mt-8 mb-4">
        Site Activity Breakdown
      </h3>
      <div className="w-full h-[300px]">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <AddTag></AddTag>
    </div>
  );
};

export default AdminProfile;
