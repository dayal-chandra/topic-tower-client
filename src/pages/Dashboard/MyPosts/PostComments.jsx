import { useParams } from "react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Modal from "react-modal";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const feedbackOptions = ["Irrelevant", "Offensive", "Spam"];
Modal.setAppElement("#root");

const PostComments = () => {
  const { postId } = useParams();
  const axiosSecure = useAxiosSecure();
  const [selectedFeedback, setSelectedFeedback] = useState({});
  const [reported, setReported] = useState({});
  const [modalContent, setModalContent] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: comments = [], isLoading } = useQuery({
    queryKey: ["comments", postId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/comments?postId=${postId}`);
      return res.data;
    },
  });

  const handleReport = async (commentId) => {
    try {
      await axiosSecure.patch(`/comments/report/${commentId}`, {
        feedback: selectedFeedback[commentId],
      });
      setReported((prev) => ({ ...prev, [commentId]: true }));
    } catch (error) {
      console.error("Reporting failed:", error);
    }
  };

  const handleFeedbackChange = (commentId, value) => {
    setSelectedFeedback((prev) => ({ ...prev, [commentId]: value }));
  };

  const handleReadMore = (text) => {
    setModalContent(text);
    setIsModalOpen(true);
  };

  if (isLoading) return <p>Loading comments...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Comments for Post</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th>Email</th>
            <th>Comment</th>
            <th>Feedback</th>
            <th>Report</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((c) => (
            <tr key={c._id} className="border-t">
              <td className="p-2">{c.userEmail}</td>
              <td className="p-2">
                {c.text.length > 20 ? (
                  <>
                    {c.text.slice(0, 20)}...
                    <button
                      className="text-blue-600 underline ml-1"
                      onClick={() => handleReadMore(c.text)}
                    >
                      Read More
                    </button>
                  </>
                ) : (
                  c.text
                )}
              </td>
              <td className="p-2">
                <select
                  value={selectedFeedback[c._id] || ""}
                  onChange={(e) => handleFeedbackChange(c._id, e.target.value)}
                  className="border rounded p-1"
                >
                  <option value="">Select</option>
                  {feedbackOptions.map((opt, idx) => (
                    <option key={idx} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <button
                  disabled={!selectedFeedback[c._id] || reported[c._id]}
                  onClick={() => handleReport(c._id)}
                  className={`px-3 py-1 rounded ${
                    reported[c._id]
                      ? "bg-gray-300 cursor-not-allowed"
                      : "bg-red-500 text-white hover:bg-red-600"
                  }`}
                >
                  {reported[c._id] ? "Reported" : "Report"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        style={{
          overlay: {
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1000,
          },
          content: {
            width: "500px",
            height: "300px",
            margin: "auto",
            padding: "20px",
            borderRadius: "10px",
            inset: "0",
          },
        }}
      >
        <div className="p-4">
          <h2 className="text-lg font-bold mb-2">Full Comment</h2>
          <p className="overflow-y-auto max-h-44">{modalContent}</p>
          <button
            onClick={() => setIsModalOpen(false)}
            className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default PostComments;
