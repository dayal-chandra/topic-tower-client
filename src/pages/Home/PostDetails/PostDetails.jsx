import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import {
  FacebookShareButton,
  FacebookIcon,
  WhatsappShareButton,
  WhatsappIcon,
} from "react-share";
import CommentSection from "./CommentSection";

const PostDetails = () => {
  const { id } = useParams();
  const axiosSecure = useAxiosSecure();
  const shareUrl = `${window.location.origin}/post/${id}`;

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <div className="bg-white shadow p-4 rounded mb-6">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={post.authorImage}
            alt="Author"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <p className="font-bold">{post.authorName}</p>
            <p className="text-sm text-gray-500">
              {new Date(post.time).toLocaleString()}
            </p>
          </div>
        </div>
        <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
        <p className="mb-4">{post.description}</p>
        <span className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm">
          {post.tag}
        </span>

        <div className="flex items-center gap-4 mt-4">
          <button className="text-green-600 font-semibold">
            👍 {post.upVote}
          </button>
          <button className="text-red-500 font-semibold">
            👎 {post.downVote}
          </button>

          <FacebookShareButton url={shareUrl}>
            <FacebookIcon size={32} round />
          </FacebookShareButton>

          <WhatsappShareButton url={shareUrl}>
            <WhatsappIcon size={32} round />
          </WhatsappShareButton>
        </div>
      </div>

      <CommentSection postId={id} />
    </div>
  );
};

export default PostDetails;
