import { useForm } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../../hooks/useAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const CommentSection = ({ postId }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();
  const queryClient = useQueryClient();

  const { data: comments = [] } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/comments?postId=${postId}`);
      return res.data;
    },
  });

  const mutation = useMutation({
    mutationFn: (data) => axiosSecure.post("/comments", data),
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", postId]);
      reset();
    },
  });

  const onSubmit = (data) => {
    const comment = {
      ...data,
      postId,
      userName: user.displayName,
      userImage: user.photoURL,
      userEmail: user.email,
      reported: false,
      feedback: "",
      time: new Date().toISOString(),
    };
    mutation.mutate(comment);
  };

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-3">Comment</h3>
      {user ? (
        <form onSubmit={handleSubmit(onSubmit)} className="mb-4 flex gap-2">
          <input
            {...register("text")}
            placeholder="Write a comment"
            className="input input-bordered w-full"
            required
          />
          <button className="btn bg-green-600 text-white hover:bg-green-700">
            Comment
          </button>
        </form>
      ) : (
        <p className="pb-5">Login to comment</p>
      )}

      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment._id}
            className="bg-base-200 p-3 rounded flex items-start gap-3"
          >
            <img
              src={comment.userImage}
              className="w-8 h-8 object-cover rounded-full"
            />
            <div>
              <p className="font-bold">{comment.userName}</p>
              <p>{comment.text}</p>
              <small className="text-gray-400">
                {new Date(comment.time).toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
