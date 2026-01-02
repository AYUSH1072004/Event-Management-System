import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const MemberList = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/members")
      .then((res) => setMembers(res.data.data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this member?")) return;
    await api.delete(`/api/members/${id}`);
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="bg-white rounded-2xl shadow border overflow-hidden">
      {/* HEADER */}
      <div className="flex justify-between items-center px-6 py-4 border-b">
        <h2 className="text-xl font-semibold">Members</h2>
        <Link
          to="/members/create"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
        >
          + Add Member
        </Link>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="w-20 px-6 py-3 text-left">Rank</th>
              <th className="w-22.5 px-6 py-3 text-center">Photo</th>
              <th className="w-65 px-6 py-3 text-left">Name</th>
              <th className="w-65 px-6 py-3 text-left">Position</th>
              <th className="w-60 px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {members.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  className="px-6 py-10 text-center text-gray-400"
                >
                  No members found
                </td>
              </tr>
            )}

            {members.map((m) => (
              <tr key={m.id} className="hover:bg-gray-50">
                {/* RANK */}
                <td className="px-6 py-4">{m.rank ?? "-"}</td>

                {/* PHOTO */}
                <td className="px-6 py-4 text-center">
                  {m.photo_url ? (
                    <img
                      src={m.photo_url}
                      alt={m.name}
                      className="h-10 w-10 mx-auto rounded-full object-cover border"
                    />
                  ) : (
                    <div className="h-10 w-10 mx-auto rounded-full border text-xs flex items-center justify-center text-gray-400">
                      N/A
                    </div>
                  )}
                </td>

                {/* NAME */}
                <td className="px-6 py-4 font-medium truncate">{m.name}</td>

                {/* POSITION */}
                <td className="px-6 py-4 truncate">{m.position}</td>

                {/* ACTIONS */}
                <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                  <Link
                    to={`/members/view/${m.id}`}
                    className="px-3 py-1 text-xs bg-gray-100 rounded-full hover:bg-gray-200"
                  >
                    View
                  </Link>

                  <Link
                    to={`/members/edit/${m.id}`}
                    className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(m.id)}
                    className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full hover:bg-red-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MemberList;
