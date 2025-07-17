import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AllPosts = () => {
  const axiosSecure = useAxiosSecure();

  const {
    data: posts = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosSecure.get("/posts");
      return res.data;
    },
  });

  if (isLoading) return <p>Loading posts...</p>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="py-20 max-w-7xl mx-auto ">
      <h2 className="text-2xl font-bold mb-4 text-center">All Posts</h2>
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-4 rounded shadow border">
              <h3 className="text-xl text-black font-semibold break-words">
                {post.title}
              </h3>
              <p className="text-gray-600 break-words">{post.description}</p>
              <p className="text-sm text-blue-400 btn btn-xs rounded-full bg-blue-100 mt-1">
                Tag: {post.tag}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllPosts;
