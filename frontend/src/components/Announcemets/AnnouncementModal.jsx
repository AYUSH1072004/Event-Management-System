const AnnouncementModal = ({ announcement, onClose }) => {
  // ✅ correct image source
  const imageSrc = announcement.photo_url || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm w-[90%] max-w-lg rounded-2xl shadow-2xl relative border border-gray-200/50 dark:border-gray-700/50 animate-scaleIn">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 text-xl font-bold transition-colors"
        >
          ✕
        </button>

        {/* IMAGE */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt={announcement.title}
            className="w-full h-56 object-cover rounded-t-2xl"
            loading="lazy"
          />
        )}

        {/* CONTENT */}
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            {announcement.title}
          </h2>

          {announcement.description && (
            <p className="text-gray-600 dark:text-gray-300 mt-3 text-base leading-relaxed">
              {announcement.description}
            </p>
          )}

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-medium">
            Valid till:{" "}
            {announcement.end_date
              ? new Date(announcement.end_date).toLocaleDateString()
              : "-"}
          </p>

          {announcement.link && (
            <a
              href={announcement.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex mt-6 px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Open Link →
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementModal;
