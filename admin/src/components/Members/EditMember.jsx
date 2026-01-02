import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const EditMember = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    position: "",
    rank: "",
    photo: null, // FILE only
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});

  // 🔹 FETCH MEMBER
  useEffect(() => {
    api
      .get(`/api/members/${id}`)
      .then((res) => {
        const m = res.data.data;

        setFormData({
          name: m.name || "",
          position: m.position || "",
          rank: m.rank ?? "",
          photo: null, // keep null
        });

        // ✅ existing image from backend
        setPreview(m.photo_url || null);
      })
      .catch(() => alert("Failed to load member ❌"))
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
      payload.append("name", formData.name);
      payload.append("position", formData.position);
      payload.append("rank", formData.rank);

      if (formData.photo) {
        payload.append("photo", formData.photo);
      }

      await api.post(`/api/members/${id}?_method=PUT`, payload);

      alert("Member updated successfully ✅");
      navigate("/members/list");
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors || {});
      } else {
        alert("Update failed ❌");
      }
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
      <h2 className="text-2xl font-semibold mb-6">Edit Member</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
          required
        />
        {errors.name && <p className="text-red-600">{errors.name[0]}</p>}

        <input
          name="position"
          value={formData.position}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
          required
        />

        <input
          type="number"
          name="rank"
          value={formData.rank}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />

        {/* IMAGE */}
        <div>
          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="px-5 py-2 border border-dashed rounded"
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

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 h-40 w-40 rounded-full object-cover border"
            />
          )}
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Update Member
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditMember;
