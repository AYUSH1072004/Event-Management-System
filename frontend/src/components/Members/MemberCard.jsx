import { useState } from "react";
import MemberModal from "./MemberModal";

const MemberCard = ({ member }) => {
  const [open, setOpen] = useState(false);

  const imageSrc = member.photo_url
    ? member.photo_url.startsWith("http")
      ? member.photo_url
      : `http://localhost:8000/storage/${member.photo_url}`
    : null;

  return (
    <>
      {/* Circular Member Card */}
      <div
        onClick={() => setOpen(true)}
        className="
          group cursor-pointer
          bg-white/80 dark:bg-gray-800/80
          backdrop-blur-sm
          rounded-full
          overflow-hidden
          shadow-lg hover:shadow-2xl
          border-4 border-transparent
          hover:border-blue-400/60 dark:hover:border-blue-500/60
          transition-all duration-500
          hover:scale-110
          w-48 h-48
          mx-auto
          flex flex-col items-center justify-center
          relative
        "
      >
        {/* Circular Image */}
        <div className="w-full h-full rounded-full overflow-hidden relative">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={member.name}
              className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
              <span className="text-4xl font-bold text-white/50">
                {member.name.charAt(0).toUpperCase()}
              </span>
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
            <span className="text-white text-sm font-semibold tracking-wide">
              View Profile →
            </span>
          </div>
        </div>

        {/* Name & Position Below Circle */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
            {member.name}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-medium mt-1">
            {member.position}
          </p>
        </div>
      </div>

      {/* Modal */}
      {open && <MemberModal member={member} onClose={() => setOpen(false)} />}
    </>
  );
};

export default MemberCard;
