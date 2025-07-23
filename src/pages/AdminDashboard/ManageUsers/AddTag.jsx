import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const AddTag = () => {
  const [tagName, setTagName] = useState("");
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Get all tags
  const { data: tags = [] } = useQuery({
    queryKey: ["tags"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tags");
      return res.data;
    },
  });

  // Add new tag
  const handleAddTag = async (e) => {
    e.preventDefault();
    if (!tagName.trim()) return;

    try {
      const res = await axiosSecure.post("/tags", { name: tagName });
      if (res.data.insertedId) {
        Swal.fire("Success!", "Tag added successfully.", "success");
        setTagName("");
        queryClient.invalidateQueries(["tags"]);
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.error || "Failed to add tag",
        "error"
      );
    }
  };

  return (
    <div className="p-6 my-10 bg-gradient-to-r from-blue-100 to-green-100 text-black rounded shadow">
      <h2 className="text-xl font-bold mb-4">Manage Tags</h2>
      <form
        onSubmit={handleAddTag}
        className="flex flex-col items-center gap-3 mb-4"
      >
        <input
          type="text"
          value={tagName}
          onChange={(e) => setTagName(e.target.value)}
          placeholder="Enter new tag"
          className="border px-3 py-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-green-600"
        />
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Add Tag
        </button>
      </form>

      <div>
        <h4 className="font-semibold mb-2">Existing Tags:</h4>
        <div className="flex flex-wrap gap-3 mt-2">
          {tags.map((tag) => (
            <span
              key={tag._id}
              className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full shadow-sm hover:bg-blue-200 transition-all duration-200"
            >
              #{tag.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddTag;
