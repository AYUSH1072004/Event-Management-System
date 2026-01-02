import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ViewMember = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);

  useEffect(() => {
    api
      .get(`/api/members/${id}`)
      .then((res) => setMember(res.data.data))
      .catch(() => alert("Failed to load member ❌"));
  }, [id]);

  if (!member) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded shadow text-center">
      {/* IMAGE */}
      {member.photo_url ? (
        <img
          src={member.photo_url} // ✅ STORAGE IMAGE
          alt={member.name}
          className="w-40 h-40 rounded-full object-cover mx-auto mb-4 border"
          loading="lazy"
        />
      ) : (
        <div className="w-40 h-40 rounded-full mx-auto mb-4 border flex items-center justify-center text-gray-400">
          No Image
        </div>
      )}

      <h2 className="text-2xl font-semibold">{member.name}</h2>
      <p className="text-gray-600">{member.position}</p>
      <p className="text-sm text-gray-500 mt-1">Rank: {member.rank ?? "-"}</p>

      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 border rounded"
        >
          Back
        </button>

        <button
          onClick={() => navigate(`/members/edit/${member.id}`)}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Edit
        </button>
      </div>
    </div>
  );
};

export default ViewMember;
