import AnnouncementCard from "./AnnouncementCard";
import { Link } from "react-router-dom";

const AnnouncementList = ({
  announcements = [],
  limit,
  showMore = false,
  moreLink = "/announcements",
}) => {
  const visible = limit ? announcements.slice(0, limit) : announcements;

  return (
    <>
      {/* CENTERED GRID */}
      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {visible.map((a) => (
            <AnnouncementCard key={a.id} announcement={a} />
          ))}
        </div>
      </div>

      {/* MORE BUTTON (ONLY HOME) */}
      {showMore && announcements.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link
            to={moreLink}
            className="
              px-8 py-3 rounded-full
              bg-blue-600 text-white text-sm font-medium
              hover:bg-blue-700 transition
              shadow-md hover:shadow-lg
            "
          >
            View All Announcements →
          </Link>
        </div>
      )}
    </>
  );
};

export default AnnouncementList;
