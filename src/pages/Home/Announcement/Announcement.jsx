import React from "react";

const Announcement = ({ announcements }) => {
  if (!announcements || announcements.length === 0) return null;
  return (
    <div className="max-w-5xl mx-auto my-8 px-4">
      <h2 className="text-2xl font-semibold mb-4">📢 Announcements</h2>
      <div className="space-y-4">
        {announcements.map((item) => (
          <div
            key={item._id}
            className="p-4 border-l-4 border-yellow-400 bg-yellow-50 rounded-md shadow"
          >
            <h3 className="font-bold text-lg">{item.title}</h3>
            <p className="text-sm text-gray-700">{item.message}</p>
            <p className="text-xs text-gray-500 mt-1">📅 {item.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Announcement;
