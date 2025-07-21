import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import Loading from "../../../components/Loading/Loading";

const ReportedActivities = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: reportedComments = [],
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["reportedComments"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/reported-comments");
      return res.data;
    },
  });

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This comment will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });
    if (confirm.isConfirmed) {
      await axiosSecure.delete(`/admin/reported-comments/${id}`);
      refetch();
      Swal.fire("Deleted!", "The comment has been removed.", "success");
    }
  };

  const handleIgnore = async (id) => {
    await axiosSecure.patch(`/admin/reported-comments/${id}/ignore`);
    refetch();
    Swal.fire("Ignored!", "The report has been dismissed.", "success");
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Reported Comments</h2>
      {reportedComments.length === 0 ? (
        <p className="text-gray-600">No reported comments found.</p>
      ) : (
        <div className="grid gap-4">
          {reportedComments.map((comment) => (
            <div key={comment._id} className="border p-4 rounded shadow-md">
              <div className="flex gap-4 items-start">
                <img
                  src={comment.userImage}
                  alt="User"
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <p className="font-semibold">{comment.userName}</p>
                  <p className="text-sm text-gray-500">{comment.userEmail}</p>
                  <p className="mt-2">{comment.text}</p>
                  <p className="text-sm text-red-600 mt-1">
                    Feedback: {comment.feedback}
                  </p>
                  <p className="text-xs text-gray-400">
                    Time: {new Date(comment.time).toLocaleString()}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleDelete(comment._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleIgnore(comment._id)}
                      className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                    >
                      Ignore
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReportedActivities;
