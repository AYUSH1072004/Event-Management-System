import React, { useRef, useState } from "react";
import api from "../../api/axios";

const MemberForm = () => {
  const fileRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    rank: "",
    category: "",
    photo: null, // ✅ FILE OBJECT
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

    setFormData((prev) => ({
      ...prev,
      photo: file, // ✅ FILE
    }));

    // preview only
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("name", formData.name);
      payload.append("position", formData.position);
      payload.append("rank", formData.rank);
      payload.append("category", formData.category);

      if (formData.photo) {
        payload.append("photo", formData.photo); // ✅ FILE
      }

      await api.post("/api/members", payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Member added successfully ✅");

      // reset
      setFormData({
        name: "",
        position: "",
        rank: "",
        category: "",
        photo: null,
      });
      setPreview(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to add member ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex justify-center pt-10 px-4">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg border">
        <div className="px-8 py-6 border-b">
          <h2 className="text-2xl font-semibold">Add Member</h2>
          <p className="text-sm text-gray-500 mt-1">
            Add member details visible on the website.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Position</label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Rank</label>
            <input
              type="number"
              name="rank"
              value={formData.rank}
              onChange={handleChange}
              className="w-full border rounded-md px-4 py-2"
              required
            />
          </div>

          {/* PHOTO */}
          <div>
            <label className="block text-sm font-medium mb-2">Photo</label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <input
                  type="file"
                  accept="image/*"
                  ref={fileRef}
                  onChange={handlePhotoChange}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileRef.current.click()}
                  className="px-5 py-2 border border-dashed rounded-md hover:bg-gray-50"
                >
                  Select Photo
                </button>
              </div>

              <div className="flex justify-center">
                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-40 w-40 rounded-full object-cover border"
                  />
                ) : (
                  <div className="h-40 w-40 rounded-full border flex items-center justify-center text-gray-400">
                    No image
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {loading ? "Saving..." : "Save Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MemberForm;
