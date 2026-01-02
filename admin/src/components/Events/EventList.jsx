import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await api.get("/api/events");
      const allEvents = [
        ...res.data.upcoming,
        ...res.data.recent,
        ...res.data.past,
      ];

      // Sort by end_date (latest first)
      allEvents.sort((a, b) => new Date(b.end_date) - new Date(a.end_date));

      setEvents(allEvents);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    await api.delete(`/api/events/${id}`);
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  const badge = (s) =>
    s === "upcoming"
      ? "bg-blue-100 text-blue-700"
      : s === "recent"
      ? "bg-green-100 text-green-700"
      : "bg-gray-200 text-gray-700";

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl shadow border overflow-hidden">
      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <h2 className="text-xl font-semibold">Events</h2>
        <Link
          to="/events/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Event
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="w-[80px] px-6 py-3 text-left">ID</th>
              <th className="w-[90px] px-6 py-3 text-center">Image</th>
              <th className="w-[320px] px-6 py-3 text-left">Title</th>
              <th className="w-[160px] px-6 py-3 text-left">End Date</th>
              <th className="w-[140px] px-6 py-3 text-left">Status</th>
              <th className="w-[260px] px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {events.length === 0 && (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-10 text-center text-gray-400"
                >
                  No events found
                </td>
              </tr>
            )}

            {events.map((e) => (
              <tr key={e.id} className="hover:bg-gray-50">
                {/* ID */}
                <td className="px-6 py-4">#{e.id}</td>

                {/* IMAGE */}
                <td className="px-6 py-4 text-center">
                  {e.photo_url ? (
                    <img
                      src={e.photo_url}
                      alt={e.title}
                      className="h-12 w-12 mx-auto rounded-lg object-cover border"
                    />
                  ) : (
                    <div className="h-12 w-12 mx-auto border rounded-lg text-xs flex items-center justify-center text-gray-400">
                      N/A
                    </div>
                  )}
                </td>

                {/* TITLE */}
                <td className="px-6 py-4 font-medium truncate">{e.title}</td>

                {/* END DATE */}
                <td className="px-6 py-4">
                  {new Date(e.end_date).toLocaleDateString()}
                </td>

                {/* STATUS */}
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${badge(
                      e.status
                    )}`}
                  >
                    {e.status}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                  <Link
                    to={`/events/view/${e.id}`}
                    className="px-3 py-1 text-xs bg-gray-100 rounded-full hover:bg-gray-200"
                  >
                    View
                  </Link>

                  <Link
                    to={`/events/edit/${e.id}`}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(e.id)}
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

export default EventList;
