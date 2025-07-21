import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import { Link } from "react-router";
import Swal from "sweetalert2";

const MyPosts = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  // console.log(user.email);
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["myPosts", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/my-posts?email=${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.delete(`/posts/${id}`);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Deleted!", "Your post has been deleted.", "success");
      queryClient.invalidateQueries(["myPosts"]);
    },
  });

  if (isLoading) return <p>Loading your posts...</p>;

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-6">My Posts - {posts.length}</h2>

      {posts.length === 0 ? (
        <p>You haven't added any post yet.</p>
      ) : (
        <table className="min-w-full bg-white text-black border rounded shadow">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Votes</th>
              <th className="py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post._id} className="border-t">
                <td className="py-3 px-4 max-w-[200px] truncate">
                  {post.title}
                </td>
                <td className="py-3 px-4">{post.upVote - post.downVote}</td>
                <td className="py-3 px-4 space-x-2">
                  <Link
                    to={`/dashboard/comments/${post._id}`}
                    className="bg-[#0fbc40] text-white px-3 py-1 rounded"
                  >
                    Comments
                  </Link>
                  <button
                    onClick={() =>
                      Swal.fire({
                        title: "Are you sure?",
                        text: "This will permanently delete your post.",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#d33",
                        cancelButtonColor: "#3085d6",
                        confirmButtonText: "Yes, delete it!",
                      }).then((result) => {
                        if (result.isConfirmed) {
                          deleteMutation.mutate(post._id);
                        }
                      })
                    }
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default MyPosts;
