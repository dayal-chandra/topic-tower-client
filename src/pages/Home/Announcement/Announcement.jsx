import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const Announcement = () => {
  const axiosSecure = useAxiosSecure();

  const { data: announcements = [] } = useQuery({
    queryKey: ["announcements"],
    queryFn: async () => {
      const res = await axiosSecure.get("/announcements");
      return res.data;
    },
  });

  if (!announcements.length) return null;

  return (
    <div className="px-5 md:px-0 mt-28">
      <div className="bg-yellow-50 text-black p-5 rounded-xl shadow-md my-5 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-3">📢 Announcements</h2>
        <div className="space-y-3">
          {announcements.map((a) => (
            <div key={a._id} className="border-l-4 border-yellow-500 pl-4">
              <h3 className="text-md font-semibold">{a.title}</h3>
              <p className="text-gray-600">{a.description}</p>
              <p className="text-sm text-gray-400">By {a.authorName}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Announcement;
