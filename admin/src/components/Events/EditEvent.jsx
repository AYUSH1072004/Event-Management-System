import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    link: "",
    description: "",
    end_date: "",
    status: "",
    photo: null, // FILE object
  });

  const [preview, setPreview] = useState(null); // image URL
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // 🔹 FETCH EVENT
  useEffect(() => {
    api
      .get(`/api/events/${id}`)
      .then((res) => {
        const e = res.data.data;

        setFormData({
          title: e.title || "",
          link: e.link || "",
          description: e.description || "",
          end_date: e.end_date, // already YYYY-MM-DD
          status: e.status || "",
          photo: null, // keep null until new file selected
        });

        // 👇 existing image from backend
        setPreview(
          e.photo_url || "https://via.placeholder.com/800x500?text=No+Image"
        );
      })
      .catch(() => alert("Failed to load event ❌"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🔹 FILE SELECT
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prev) => ({ ...prev, photo: file }));
    setPreview(URL.createObjectURL(file));
  };

  // 🔹 SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    try {
      const payload = new FormData();

      payload.append("title", formData.title);
      payload.append("link", formData.link);
      payload.append("description", formData.description);
      payload.append("end_date", formData.end_date);

      if (formData.status) {
        payload.append("status", formData.status);
        payload.append("is_manual", "1");
      }

      if (formData.photo) {
        payload.append("photo", formData.photo);
      }

      await api.post(`/api/events/${id}?_method=PUT`, payload);

      alert("Event updated successfully ✅");
      navigate(`/events/list`);
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        console.error(err);
        alert("Update failed ❌");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-xl text-gray-600">Loading event...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Edit Event</h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* TITLE */}
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg"
            required
          />
          {errors.title && (
            <p className="text-red-600 text-sm">{errors.title[0]}</p>
          )}

          {/* DESCRIPTION */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            className="w-full px-4 py-3 border rounded-lg"
            required
          />
          {errors.description && (
            <p className="text-red-600 text-sm">{errors.description[0]}</p>
          )}

          {/* LINK + STATUS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="url"
              name="link"
              value={formData.link}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-lg"
            >
              <option value="">Auto (Recommended)</option>
              <option value="upcoming">Upcoming</option>
              <option value="recent">Recent</option>
              <option value="past">Past</option>
            </select>
          </div>

          {/* IMAGE */}
          <div>
            <button
              type="button"
              onClick={() => fileInputRef.current.click()}
              className="px-6 py-3 border-2 border-dashed rounded-xl"
            >
              Change Photo
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />

            <div className="mt-4">
              <img
                src={preview}
                alt="preview"
                className="w-full max-w-md h-80 object-cover rounded-xl border"
              />
            </div>

            <p className="text-sm text-gray-500 mt-2">
              Leave unchanged to keep current image
            </p>
          </div>

          {/* END DATE */}
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="w-full px-4 py-3 border rounded-lg"
            required
          />
          {errors.end_date && (
            <p className="text-red-600 text-sm">{errors.end_date[0]}</p>
          )}

          {/* BUTTONS */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-3 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg"
            >
              Update Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditEvent;
