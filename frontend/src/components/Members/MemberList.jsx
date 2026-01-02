import MemberCard from "./MemberCard";
import { Link } from "react-router-dom";

const MemberList = ({ members = [], limit, showMore, moreLink }) => {
  const visible = limit ? members.slice(0, limit) : members;

  return (
    <>
      <div className="flex justify-center">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {visible.map((m) => (
            <MemberCard key={m.id} member={m} />
          ))}
        </div>
      </div>

      {showMore && members.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link
            to={moreLink}
            className="px-6 py-2 text-sm rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            View All →
          </Link>
        </div>
      )}
    </>
  );
};

export default MemberList;
