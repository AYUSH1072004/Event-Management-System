import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const EditAnnouncement = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    link: "",
    end_date: "",
  });

  const [loading, setLoading] = useState(true);

  // 🔹 Fetch announcement
  useEffect(() => {
    api
      .get(`/api/announcements/${id}`)
      .then((res) => {
        const a = res.data.data;
        setFormData({
          title: a.title,
          description: a.description || "",
          link: a.link || "",
          end_date: a.end_date,
        });
      })
      .catch(() => alert("Failed to load announcement"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:8000/api/announcements/${id}`,
        formData
      );
      alert("Announcement updated ✅");
      navigate("/announcements/list");
    } catch (err) {
      alert("Update failed ❌");
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex justify-center pt-10">
      <div className="w-full max-w-2xl bg-white rounded shadow p-8">
        <h2 className="text-2xl font-semibold mb-6">Edit Announcement</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Title"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
            placeholder="Description"
          />

          <input
            name="link"
            value={formData.link}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Reference Link"
          />

          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />

          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button className="px-6 py-2 bg-blue-600 text-white rounded">
              Update Announcement
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAnnouncement;
