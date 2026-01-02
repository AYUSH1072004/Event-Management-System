const MemberModal = ({ member, onClose }) => {
  const imageSrc = member.photo_url
    ? member.photo_url.startsWith("http")
      ? member.photo_url
      : `${import.meta.env.VITE_BACKEND_URL}/${member.photo_url}`
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm w-[90%] max-w-md rounded-2xl shadow-2xl relative border border-gray-200/50 dark:border-gray-700/50 animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 text-xl font-bold transition-colors"
        >
          ✕
        </button>

        {imageSrc && (
          <img
            src={imageSrc}
            alt={member.name}
            className="w-full h-56 object-cover rounded-t-2xl"
            loading="lazy"
          />
        )}

        <div className="p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
            {member.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-base font-medium mb-2">
            {member.position}
          </p>

          {member.rank && (
            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
              Rank: {member.rank}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberModal;
