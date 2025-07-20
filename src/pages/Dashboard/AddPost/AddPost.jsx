import React, { useState } from "react";
import Select from "react-select";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";

const tagOptions = [
  { value: "JavaScript", label: "JavaScript" },
  { value: "React", label: "React" },
  { value: "Firebase", label: "Firebase" },
  { value: "CSS", label: "CSS" },
  { value: "HTML", label: "HTML" },
  { value: "Express", label: "Express" },
  { value: "Node.js", label: "Node.js" },
  { value: "TypeScript", label: "TypeScript" },
  { value: "MongoDB", label: "MongoDB" },
  { value: "MERN", label: "MERN" },
  { value: "web_dev", label: "web_dev" },
];

const AddPost = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { data: dbUser = {}, isLoading: userLoading } = useQuery({
    queryKey: ["dbUser", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/${user.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTag, setSelectedTag] = useState(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["postCount", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/count?email=${user.email}`);
      return res.data.count;
    },
    enabled: !!user?.email,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading post count</p>;

  if (!user || isLoading || userLoading) return <p>Loading...</p>;

  if (data >= 5 && dbUser?.role !== "member") {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-gradient-to-r from-blue-100 to-green-100 rounded shadow text-center">
        <p className="mb-4 text-lg text-black font-semibold">
          You have reached the limit of 5 posts.
        </p>
        <Link
          to="/membership"
          className="bg-green-600 text-white px-6 py-2 rounded"
        >
          Become a Member
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      authorName: user.displayName,
      authorEmail: user.email,
      authorImage: user.photoURL,
      title,
      description,
      tag: selectedTag?.value,
      upVote: 0,
      downVote: 0,
      date: new Date().toISOString(),
    };

    console.log("Post to send:", newPost);
    axiosSecure.post("/posts", newPost).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Post Added Successfully!",
          showConfirmButton: false,
          timer: 1500,
        });
        navigate("/");
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white text-black rounded-lg shadow mt-8">
      <h2 className="text-2xl font-bold mb-6">Add a New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex items-center gap-4">
          <img
            src={user.photoURL}
            alt="Author"
            className="w-12 h-12 object-cover rounded-full"
          />
          <div>
            <p className="font-semibold">{user.displayName}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Post Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Post Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows="5"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring"
          ></textarea>
        </div>

        <div>
          <label className="block font-medium mb-1">Tag</label>
          <Select
            options={tagOptions}
            value={selectedTag}
            onChange={setSelectedTag}
            placeholder="Select a tag"
          />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default AddPost;
