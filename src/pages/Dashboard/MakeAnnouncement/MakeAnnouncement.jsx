import React from "react";
import { useForm } from "react-hook-form";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import useAuth from "../../../hooks/useAuth";

const MakeAnnouncement = () => {
  const { register, handleSubmit, reset } = useForm();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  // console.log(user.displayName);
  // console.log(user.photoURL);

  const onSubmit = async (data) => {
    try {
      const result = await Swal.fire({
        title: "Are you sure?",
        text: "Do you want to post this announcement?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#0fbc40",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, post it!",
      });

      if (result.isConfirmed) {
        const res = await axiosSecure.post("/announcements", data);
        if (res.data.insertedId) {
          Swal.fire("Posted!", "Your announcement has been posted.", "success");
          reset();
        }
      }
    } catch (err) {
      Swal.fire("Error!", "Something went wrong while posting.", "error");
      console.error(err);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-5 bg-base-200 rounded shadow-sm">
      <h2 className="text-xl font-bold mb-4">Make Announcement</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          {...register("authorImage")}
          placeholder={user.photoURL}
          defaultValue={user.photoURL}
          readOnly
          className="input input-bordered w-full"
          required
        />
        <input
          {...register("authorName")}
          placeholder={user.displayName}
          defaultValue={user.displayName}
          readOnly
          className="input input-bordered w-full"
          required
        />
        <input
          {...register("title")}
          placeholder="Title"
          className="input input-bordered w-full"
          required
        />
        <textarea
          {...register("description")}
          placeholder="Description"
          className="textarea textarea-bordered w-full"
          required
        />
        <button
          type="submit"
          className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default MakeAnnouncement;
