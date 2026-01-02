import React, { useState, useRef } from "react";
import api from "../../api/axios";

const AnnouncementForm = () => {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    link: "",
    description: "",
    end_date: "",
    photo: null, // ✅ FILE object
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ FILE SELECT (NO BASE64)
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
      payload.append("description", formData.description || "");
      payload.append("link", formData.link || "");
      payload.append("end_date", formData.end_date);

      if (formData.photo) {
        payload.append("photo", formData.photo);
      }

      await api.post("/api/announcements", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Announcement created successfully ✅");

      // RESET
      setFormData({
        title: "",
        link: "",
        description: "",
        end_date: "",
        photo: null,
      });
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to create announcement ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex justify-center pt-10 px-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border">
        {/* Header */}
        <div className="px-8 py-6 border-b">
          <h2 className="text-2xl font-semibold">Create Announcement</h2>
          <p className="text-sm text-gray-500 mt-1">
            Publish important updates for users.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border rounded-md px-4 py-2"
            />
          </div>

          {/* Link + Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="url"
              name="link"
              placeholder="https://example.com"
              value={formData.link}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
            />

            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
              required
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Image (optional)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-full max-w-xl h-72 object-cover rounded-lg border"
              />
            )}
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-6 border-t">
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-3 rounded-xl text-white ${
                loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Publishing..." : "Publish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnnouncementForm;
