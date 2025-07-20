import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Loading from "../../../components/Loading/Loading";
import { FaThumbsUp, FaThumbsDown, FaCommentDots } from "react-icons/fa";
import { Link } from "react-router";
import { useState } from "react";

const POSTS_PER_PAGE = 5;

const AllPosts = () => {
  const axiosSecure = useAxiosSecure();
  const [page, setPage] = useState(0);

  const {
    data: postData = { posts: [], total: 0 },
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/posts?page=${page}&limit=${POSTS_PER_PAGE}`
      );
      return res.data;
    },
    keepPreviousData: true,
  });

  const totalPages = Math.ceil(postData.total / POSTS_PER_PAGE);

  if (isLoading) return <Loading />;
  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="py-20 max-w-7xl mx-auto px-5 md:px-0">
      <h2 className="text-3xl font-bold mb-6 text-center">All Posts</h2>

      {postData.posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        <>
          <div className="text-black grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {postData.posts.map((post) => (
              <Link key={post._id} to={`/post-details/${post._id}`}>
                <div className="bg-gradient-to-r from-blue-100 to-green-100 p-5 rounded-2xl shadow-xl border flex flex-col justify-between h-full">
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

                  {/* Title & Tag */}
                  <div className="flex flex-col gap-2 mt-4 flex-grow">
                    <h3 className="text-lg font-semibold break-words">
                      {post.title}
                    </h3>
                    <p className="text-xs text-blue-500 mt-2">#{post.tag}</p>
                  </div>

                  {/* Action buttons */}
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

          {/* Pagination */}
          <div className="flex justify-center mt-8 gap-2">
            {[...Array(totalPages).keys()].map((pg) => (
              <button
                key={pg}
                onClick={() => setPage(pg)}
                className={`px-3 py-1 rounded-md border text-sm ${
                  page === pg
                    ? "bg-green-500 text-white"
                    : "bg-white text-gray-700"
                }`}
              >
                {pg + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AllPosts;
