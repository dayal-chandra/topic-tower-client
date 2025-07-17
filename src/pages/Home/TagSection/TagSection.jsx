const tags = ["javascript", "react", "node", "css", "html", "mongodb"];

const TagSection = ({ onTagClick }) => {
  return (
    <div className="my-8 px-5 flex flex-col justify-center items-center">
      <h2 className="text-3xl font-semibold mb-4">Browse by Tags</h2>
      <div className="flex flex-wrap gap-3">
        {tags.map((tag, index) => (
          <button
            key={index}
            onClick={() => onTagClick(tag)}
            className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full hover:bg-blue-200 transition"
          >
            #{tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TagSection;
