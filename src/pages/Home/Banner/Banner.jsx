import { useState } from "react";
import Swal from "sweetalert2";

const Banner = ({ onSearch }) => {
  const [searchText, setSearchText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchText);
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-100 to-green-100 py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800">
          Discover Discussions
        </h1>
        <p className="text-gray-600 mb-6 text-lg">
          Search posts by topic tags and explore trending discussions.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center justify-center gap-2"
        >
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search by tag (javascript, react, mongodb)"
            className="w-full max-w-md px-4 py-2 border text-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white border px-5 py-2 rounded-md "
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
};

export default Banner;
