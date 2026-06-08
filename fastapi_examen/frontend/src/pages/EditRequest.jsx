import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

function EditRequest() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [userId, setUserId] = useState("");
  const [skillId, setSkillId] = useState("");
  const [minLevel, setMinLevel] = useState(1);
  const [urgency, setUrgency] = useState("low");

  useEffect(() => {
    loadRequest();
  }, []);

  const loadRequest = async () => {
    try {
      const res = await axios.get(`${API_URL}/requests/${id}`);
      const r = res.data;
      setRequest(r);
      setUserId(r.user_id);
      setSkillId(r.skill_id);
      setMinLevel(r.min_level);
      setUrgency(r.urgency);
      setLoading(false);
    } catch (err) {
      setError("Failed to load request");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      user_id: userId,
      skill_id: skillId,
      min_level: minLevel,
      urgency,
    };
    try {
      await axios.patch(`${API_URL}/requests/${id}`, payload);
      navigate("/requests");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.detail || "Failed to update request");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold">Edit Request</h2>
        {error && <div className="text-red-500">{error}</div>}

        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="w-full p-3 border rounded-lg"
          placeholder="User ID"
        />
        <input
          type="number"
          value={skillId}
          onChange={(e) => setSkillId(e.target.value)}
          className="w-full p-3 border rounded-lg"
          placeholder="Skill ID"
        />
        <input
          type="number"
          value={minLevel}
          onChange={(e) => setMinLevel(Number(e.target.value))}
          className="w-full p-3 border rounded-lg"
          min={1}
          max={5}
          placeholder="Min Level (1-5)"
        />
        <select
          value={urgency}
          onChange={(e) => setUrgency(e.target.value)}
          className="w-full p-3 border rounded-lg"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate("/requests")}
            className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditRequest;
