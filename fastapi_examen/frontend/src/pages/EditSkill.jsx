import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

function EditSkill() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [skill, setSkill] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    loadSkill();
  }, []);

  const loadSkill = async () => {
    try {
      const res = await axios.get(`${API_URL}/skills/${id}`);
      const s = res.data;

      setSkill(s);
      setName(s.name || "");
      setCategory(s.category || "");
      setLoading(false);
    } catch (err) {
      setError("Failed to load skill");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name: name.trim(), category: category.trim() };

    try {
      await axios.patch(`${API_URL}/skills/${id}`, payload);
      navigate("/skills");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.detail || "Failed to update skill");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold">Edit Skill</h2>

        {error && <div className="text-red-500">{error}</div>}

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Skill Name"
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          className="w-full p-3 border rounded-lg"
          required
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => navigate("/skills")}
            className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditSkill;
