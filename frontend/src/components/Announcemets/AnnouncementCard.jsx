import { useState } from "react";
import AnnouncementModal from "./AnnouncementModal";

const AnnouncementCard = ({ announcement }) => {
  const [open, setOpen] = useState(false);

  const imageSrc = announcement.photo_url || null;

  return (
    <>
      {/* CARD */}
      <div
        onClick={() => setOpen(true)}
        className="
          group cursor-pointer
          bg-white/80 dark:bg-gray-800/80
          backdrop-blur-sm
          rounded-2xl overflow-hidden
          shadow-lg hover:shadow-xl
          border border-gray-200/50 dark:border-gray-700/50
          transition-all duration-300
          hover:-translate-y-2
          aspect-square
          flex flex-col
          w-[220px]
          hover:border-blue-300/50 dark:hover:border-blue-500/50
        "
      >
        {/* IMAGE */}
        <div className="h-[60%] overflow-hidden relative">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={announcement.title}
              className="
                w-full h-full object-cover
                transition-transform duration-500
                group-hover:scale-110
              "
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center text-xs text-gray-400 dark:text-gray-500">
              No Image
            </div>
          )}
          {/* Subtle overlay for premium feel */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 px-4 py-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
              {announcement.title}
            </h3>

            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 font-medium">
              Valid till{" "}
              {announcement.end_date
                ? new Date(announcement.end_date).toLocaleDateString()
                : "-"}
            </p>
          </div>

          <span className="text-blue-600 dark:text-blue-400 text-sm font-semibold opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            View →
          </span>
        </div>
      </div>

      {/* MODAL */}
      {open && (
        <AnnouncementModal
          announcement={announcement}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default AnnouncementCard;
