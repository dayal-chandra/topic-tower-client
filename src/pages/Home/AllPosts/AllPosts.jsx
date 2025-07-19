import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../components/Loading/Loading";
import { FaThumbsUp, FaThumbsDown, FaCommentDots } from "react-icons/fa";
import { Link } from "react-router";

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

  if (isLoading) return <Loading></Loading>;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="py-20 max-w-7xl mx-auto px-5 md:px-0">
      <h2 className="text-3xl font-bold mb-6 text-center">All Posts</h2>
      {posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <div className="text-black grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {posts.map((post) => (
            <Link to={`/post-details/${post._id}`}>
              <div
                key={post._id}
                className=" bg-gradient-to-r from-blue-100 to-green-100 text-black p-5 rounded-2xl shadow-xl border flex flex-col justify-between h-full"
              >
                {/* Author Info */}
                <div className="flex gap-3 items-center">
                  <img
                    className="w-10 h-10 object-cover rounded-full border"
                    src={post.authorImage}
                    alt=""
                  />
                  <div>
                    <p className="font-semibold text-sm">{post.authorName}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(post.date).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </p>
                  </div>
                </div>

                {/* Title & Description */}
                <div className="flex flex-col gap-2 mt-4 flex-grow">
                  <h3 className="text-lg text-black font-semibold break-words">
                    {post.title}
                  </h3>

                  <p className="text-xs text-blue-500 mt-2">#{post.tag}</p>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t mt-4">
                  <div className="flex justify-center items-center gap-5">
                    <p className="flex items-center gap-1 text-sm hover:scale-105 transition cursor-pointer ">
                      <FaThumbsUp /> {post.upVote}
                    </p>
                    <p className="flex items-center gap-1 text-sm hover:scale-105 transition cursor-pointer">
                      <FaThumbsDown /> {post.downVote}
                    </p>
                  </div>
                  <p className="flex items-center gap-1 text-sm hover:scale-105 transition cursor-pointer">
                    <FaCommentDots /> {post.comments?.length || 0}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllPosts;
