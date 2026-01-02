import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast } from "react-toastify";

const UserDetailList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH USERS ================= */
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/registration");
      setUsers(res.data.data || []);
    } catch (err) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= UI ================= */
  return (
    <div className="max-w-7xl mx-auto p-6 bg-white text-black">
      {/* TITLE */}
      <h2 className="text-2xl font-semibold mb-2 text-black">
        User Detail List
      </h2>

      {/* HR */}
      <hr className="mb-6 border-gray-300" />

      {loading ? (
        <p className="text-center text-gray-600">Loading users...</p>
      ) : users.length === 0 ? (
        <p className="text-center text-gray-600">No users found</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-300 bg-white">
          <table className="min-w-full border-collapse text-black">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Mobile</th>
                <th className="px-4 py-3 text-left">Gender</th>
                <th className="px-4 py-3 text-left">CIAP</th>
                <th className="px-4 py-3 text-left">Registered</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, index) => (
                <tr
                  key={u.id}
                  className="border-t border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">
                    {u.name} {u.surname}
                  </td>
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">{u.mobile}</td>
                  <td className="px-4 py-2">{u.gender}</td>
                  <td className="px-4 py-2">{u.ciap || "-"}</td>
                  <td className="px-4 py-2 text-sm text-gray-600">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserDetailList;
