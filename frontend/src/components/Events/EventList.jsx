import { useNavigate } from "react-router-dom";
import EventCard from "./EventCard";

const EventList = ({
  events = [],
  limit = null,
  showMore = false,
  moreLink = "/events",
}) => {
  const navigate = useNavigate();

  const visibleEvents = limit ? events.slice(0, limit) : events;

  return (
    <div className="w-full flex flex-col items-center">
      {/* EVENTS GRID */}
      <div
        className="
          grid
          grid-cols-2 sm:grid-cols-3 lg:grid-cols-4
          gap-6
          max-w-fit
        "
      >
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* ✅ MORE BUTTON (ONLY WHEN NEEDED) */}
      {showMore && events.length > limit && (
        <button
          onClick={() => navigate(moreLink)}
          className="
            mt-8
            px-6 py-2
            rounded-full
            bg-blue-600 text-white text-sm font-medium
            hover:bg-blue-700
            transition
          "
        >
          View All →
        </button>
      )}
    </div>
  );
};

export default EventList;
