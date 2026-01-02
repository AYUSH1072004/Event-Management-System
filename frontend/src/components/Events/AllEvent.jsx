import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import EventList from "./EventList";

const AllEvents = () => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type"); // upcoming | recent | past

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);

      try {
        const res = await api.get("/api/events");
        const data = res.data;

        if (type && data[type]) {
          // ✅ ONLY SELECTED TYPE
          setEvents(data[type]);
        } else {
          // ✅ ALL EVENTS (fallback)
          setEvents([
            ...(data.upcoming || []),
            ...(data.recent || []),
            ...(data.past || []),
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch events", error);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [type]);

  if (loading) return <p className="p-6">Loading events...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-8 capitalize">
        {type ? `${type} Events` : "All Events"}
      </h2>

      {events.length > 0 ? (
        <EventList events={events} />
      ) : (
        <p className="text-gray-500">No events found</p>
      )}
    </div>
  );
};

export default AllEvents;
