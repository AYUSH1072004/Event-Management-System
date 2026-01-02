import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ViewEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/api/events/${id}`)
      .then((res) => {
        setEvent(res.data.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load event ❌");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-10">Loading...</div>;
  if (!event) return <div className="p-10">Event not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-white shadow rounded overflow-hidden">
        {/* IMAGE */}
        <div className="relative h-96 bg-gray-200">
          {event.photo_url ? (
            <img
              src={event.photo_url} // ✅ ONLY BACKEND STORAGE IMAGE
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500 text-lg">
              No image available
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

          <p className="mb-6 text-gray-700">
            {event.description || "No description available"}
          </p>

          <p className="font-semibold">
            End Date: {new Date(event.end_date).toLocaleDateString()}
          </p>

          <a
            href={event.link}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-blue-600 font-bold"
          >
            Open Link →
          </a>

          <div className="mt-8 flex gap-4">
            <button onClick={() => navigate(-1)} className="border px-4 py-2">
              Back
            </button>

            <button
              onClick={() => navigate(`/events/edit/${event.id}`)}
              className="bg-blue-600 text-white px-4 py-2"
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEvent;
