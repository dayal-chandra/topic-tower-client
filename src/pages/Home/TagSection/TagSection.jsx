import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Link } from "react-router";

const TagSection = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedTag, setSelectedTag] = useState("");

  //Fetch all unique tags
  const { data: tags = [], isLoading: loadingTags } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tags");
      return res.data;
    },
  });

  //Fetch posts by selected tag
  const {
    data: postsByTag = [],
    isLoading: loadingPosts,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["postsByTag", selectedTag],
    queryFn: async () => {
      const res = await axiosSecure.get(`/search?tag=${selectedTag}`);
      return res.data;
    },
    enabled: false,
  });

  //Handle tag click
  const handleTagClick = (tag) => {
    setSelectedTag(tag);
    refetch();
  };

  return (
    <section className="max-w-7xl mx-auto py-10 px-6  bg-gradient-to-r from-blue-100 to-green-100 text-black rounded-xl shadow">
      <h2 className="text-3xl font-bold mb-6">Explore Posts by Tags</h2>

      {/* Tags UI */}
      {loadingTags ? (
        <p>Loading tags...</p>
      ) : (
        <div className="flex flex-wrap gap-3 mb-6">
          {tags.map((tag, idx) => (
            <button
              key={idx}
              onClick={() => handleTagClick(tag)}
              className={`px-4 py-1 rounded-full text-sm transition ${
                tag.name === selectedTag
                  ? "bg-green-600 text-white"
                  : "bg-gray-300 text-blue-700 hover:bg-blue-200"
              }`}
            >
              #{tag.name}
            </button>
          ))}
        </div>
      )}

      {/* Selected tag heading */}
      {selectedTag && (
        <h3 className="text-lg font-semibold mb-2 text-gray-700">
          Showing posts for:{" "}
          <span className="text-blue-600">#{selectedTag}</span>
        </h3>
      )}

      {/* Posts UI */}
      {loadingPosts ? (
        <p>Loading posts...</p>
      ) : isError ? (
        <p className="text-red-500">Failed to load posts.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {postsByTag.length === 0 ? (
            <p className="col-span-full text-gray-500">
              No posts found for this tag.
            </p>
          ) : (
            postsByTag.map((post) => (
              <Link key={post._id} to={`/post-details/${post._id}`}>
                <div className="bg-white rounded-lg shadow-xl p-4 flex flex-col justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {post.title}
                  </h3>

                  <p className="text-xs text-blue-500 mt-2">#{post.tag}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      )}
    </section>
  );
};

export default TagSection;
