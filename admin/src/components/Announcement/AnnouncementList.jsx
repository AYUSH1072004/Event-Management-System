import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const AnnouncementList = () => {
  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/announcements")
      .then((res) => setAnnouncements(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    await api.delete(`/api/announcements/${id}`);
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  if (loading) return <div className="p-6 text-gray-500">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl shadow border overflow-hidden">
      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <h2 className="text-xl font-semibold">Announcements</h2>
        <button
          onClick={() => navigate("/announcements/create")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Announcement
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="w-[80px] px-6 py-3 text-left">ID</th>
              <th className="w-[90px] px-6 py-3 text-center">Image</th>
              <th className="w-[360px] px-6 py-3 text-left">Title</th>
              <th className="w-[160px] px-6 py-3 text-left">End Date</th>
              <th className="w-[260px] px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {announcements.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-10 text-center text-gray-400"
                >
                  No announcements found
                </td>
              </tr>
            )}

            {announcements.map((a) => (
              <tr key={a.id} className="hover:bg-gray-50">
                {/* ID */}
                <td className="px-6 py-4 font-medium">#{a.id}</td>

                {/* IMAGE — ✅ FIXED */}
                <td className="px-6 py-4 text-center">
                  {a.photo_url ? (
                    <img
                      src={a.photo_url}
                      alt={a.title}
                      className="h-12 w-12 mx-auto rounded-lg object-cover border"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-12 w-12 mx-auto border rounded-lg text-xs flex items-center justify-center text-gray-400">
                      N/A
                    </div>
                  )}
                </td>

                {/* TITLE */}
                <td className="px-6 py-4 font-medium truncate">{a.title}</td>

                {/* END DATE */}
                <td className="px-6 py-4">
                  {new Date(a.end_date).toLocaleDateString()}
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                  <button
                    onClick={() => navigate(`/announcements/view/${a.id}`)}
                    className="px-3 py-1 text-xs bg-gray-100 rounded-full hover:bg-gray-200"
                  >
                    View
                  </button>

                  <button
                    onClick={() => navigate(`/announcements/edit/${a.id}`)}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(a.id)}
                    className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full hover:bg-red-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AnnouncementList;
