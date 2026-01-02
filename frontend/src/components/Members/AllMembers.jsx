import { useEffect, useState } from "react";
import api from "../../api/axios";
import MemberList from "../../components/Members/MemberList";

const AllMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await api.get("/api/members");
        setMembers(res.data.data || []);
      } catch (error) {
        console.error("Failed to fetch members", error);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-8">All Members</h2>

      {loading ? (
        <p className="text-gray-500">Loading members...</p>
      ) : members.length > 0 ? (
        <MemberList members={members} />
      ) : (
        <p className="text-gray-500">No members found</p>
      )}
    </div>
  );
};

export default AllMembers;
