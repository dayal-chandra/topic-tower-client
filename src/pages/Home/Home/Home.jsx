import React, { useState } from "react";
import Banner from "../Banner/Banner";
import TagSection from "../TagSection/TagSection";
import Announcement from "../Announcement/Announcement";
import AllPosts from "../AllPosts/AllPosts";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaCommentDots, FaThumbsDown, FaThumbsUp } from "react-icons/fa";
import { Link } from "react-router";

const Home = () => {
  const [searchResults, setSearchResults] = useState([]);
  const axiosSecure = useAxiosSecure();

  const handleSearch = async (tag) => {
    try {
      const res = await axiosSecure.get(`/search?tag=${tag}`);
      setSearchResults(res.data);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  return (
    <div>
      <Banner onSearch={handleSearch}></Banner>
      <div className="max-w-7xl mx-auto py-10 flex flex-col gap-5">
        {searchResults.map((post) => (
          <Link key={post._id} to={`/post-details/${post._id}`}>
            <div className="border p-4 rounded-lg shadow">
              <h4 className="font-bold text-lg">{post.title}</h4>
              <p className="text-gray-600 text-sm">
                {post.description.slice(0, 100)}...
              </p>
            </div>
          </Link>
        ))}
      </div>
      <TagSection></TagSection>
      <Announcement></Announcement>
      <AllPosts></AllPosts>
    </div>
  );
};

export default Home;
