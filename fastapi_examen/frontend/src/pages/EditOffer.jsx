import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

function EditOffer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [userId, setUserId] = useState("");
  const [skillId, setSkillId] = useState("");
  const [level, setLevel] = useState(1);
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    loadOffer();
  }, []);

  const loadOffer = async () => {
    try {
      const res = await axios.get(`${API_URL}/offers/${id}`);
      const o = res.data;

      setOffer(o);
      setUserId(o.user_id);
      setSkillId(o.skill_id);
      setLevel(o.level);
      setDescription(o.description);
      setIsActive(o.is_active);
      setLoading(false);
    } catch (err) {
      setError("Failed to load offer");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      user_id: userId,
      skill_id: skillId,
      level,
      description,
      is_active: isActive,
    };

    try {
      await axios.patch(`${API_URL}/offers/${id}`, payload);
      navigate("/offers");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.detail || "Failed to update offer");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold">Edit Offer</h2>
        {error && <div className="text-red-500">{error}</div>}

        <input
          type="number"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="number"
          placeholder="Skill ID"
          value={skillId}
          onChange={(e) => setSkillId(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="number"
          placeholder="Level (1-5)"
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
          className="w-full p-3 border rounded-lg"
          min={1}
          max={5}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 border rounded-lg"
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          Active
        </label>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/offers")}
            className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditOffer;
