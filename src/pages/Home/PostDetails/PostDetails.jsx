import { useParams } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { FaThumbsUp, FaThumbsDown, FaCommentDots } from "react-icons/fa";
import { FacebookShareButton, WhatsappShareButton } from "react-share";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import CommentSection from "./CommentSection";
import Loading from "../../../components/Loading/Loading";
import useAuth from "../../../hooks/useAuth";

const PostDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const shareUrl = `${window.location.origin}/post/${id}`;

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/${id}`);
      return res.data;
    },
  });

  const { data: userVote } = useQuery({
    queryKey: ["vote", id, user?.uid],
    enabled: !!user?.uid,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/posts/user-vote?postId=${id}&userId=${user.uid}`
      );
      return res.data;
    },
  });

  const voteMutation = useMutation({
    mutationFn: (type) =>
      axiosSecure.patch("/posts/vote", {
        postId: id,
        userId: user.uid,
        type,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries(["post", id]);
      queryClient.invalidateQueries(["vote", id, user.uid]);
    },
  });

  const { mutate, isPending } = voteMutation;

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <div className=" bg-gradient-to-r from-blue-100 to-green-100  text-black shadow p-4 rounded mb-6">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={post.authorImage}
            alt="Author"
            className="w-12 h-12 object-cover rounded-full"
          />
          <div>
            <p className="font-bold">{post.authorName}</p>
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
        <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
        <p className="mb-4">{post.description}</p>
        <p className="text-xs text-blue-500 mt-2">#{post.tag}</p>

        <div className="flex items-center gap-6 mt-6">
          <button
            disabled={isPending}
            onClick={() => mutate("upvote")}
            className={`flex items-center gap-2 font-medium transition duration-200 ${
              userVote?.type === "upvote"
                ? "text-green-600"
                : "text-gray-600 hover:text-gray-400"
            } ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Upvote"
          >
            <FaThumbsUp className="text-xl" />
            {post.upVote}
          </button>

          <button
            disabled={isPending}
            onClick={() => mutate("downvote")}
            className={`flex items-center gap-2 font-medium transition duration-200 ${
              userVote?.type === "downvote"
                ? "text-red-600"
                : "text-gray-600 hover:text-gray-400"
            } ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
            title="Downvote"
          >
            <FaThumbsDown className="text-xl" />
            {post.downVote}
          </button>

          {/* Facebook Share */}
          <FacebookShareButton url={shareUrl} title={post.title}>
            <div
              className="text-gray-600 hover:text-gray-400 transition duration-200"
              title="Share on Facebook"
            >
              <FaFacebookF className="text-2xl" />
            </div>
          </FacebookShareButton>

          {/* WhatsApp Share */}
          <WhatsappShareButton
            url={shareUrl}
            title={post.title}
            separator=" - "
          >
            <div
              className="text-gray-600  hover:text-gray-400 transition duration-200"
              title="Share on WhatsApp"
            >
              <FaWhatsapp className="text-2xl" />
            </div>
          </WhatsappShareButton>
        </div>
      </div>

      <CommentSection postId={id} />
    </div>
  );
};

export default PostDetails;
