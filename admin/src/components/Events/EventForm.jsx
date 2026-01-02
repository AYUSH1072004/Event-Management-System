import React, { useState, useRef } from "react";
import api from "../../api/axios";

const EventForm = () => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    link: "",
    description: "",
    end_date: "",
    status: "",
    photo: null, // IMPORTANT: file object
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 📸 File select
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, photo: file }));
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();

      payload.append("title", formData.title);
      payload.append("link", formData.link);
      payload.append("description", formData.description);
      payload.append("end_date", formData.end_date);

      if (formData.photo) {
        payload.append("photo", formData.photo);
      }

      if (formData.status) {
        payload.append("status", formData.status);
        payload.append("is_manual", "1");
      }

      await api.post("/api/events", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Event created successfully ✅");

      // reset
      setFormData({
        title: "",
        link: "",
        description: "",
        end_date: "",
        status: "",
        photo: null,
      });
      setPreview(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Failed to create event ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex justify-center pt-10">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-semibold mb-8">Create Event</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Title"
            className="w-full border px-4 py-2 rounded"
            required
          />

          {/* Description */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Description"
            className="w-full border px-4 py-2 rounded"
          />

          {/* Link */}
          <input
            type="url"
            name="link"
            value={formData.link}
            onChange={handleChange}
            placeholder="https://example.com"
            className="w-full border px-4 py-2 rounded"
            required
          />

          {/* Status */}
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
          >
            <option value="">Auto (Recommended)</option>
            <option value="upcoming">Upcoming</option>
            <option value="recent">Recent</option>
            <option value="past">Past</option>
          </select>

          {/* Image */}
          <div className="flex gap-4 items-center">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="border px-4 py-2 rounded"
            />

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-32 h-32 object-cover rounded border"
              />
            )}
          </div>

          {/* End Date */}
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded"
            required
          />

          <button
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            {loading ? "Publishing..." : "Publish Event"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EventForm;
