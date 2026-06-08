import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

const RequestForm = ({ existingRequest, onSuccess, onCancel }) => {
  const [userId, setUserId] = useState("");
  const [skillId, setSkillId] = useState("");
  const [minLevel, setMinLevel] = useState(1);
  const [urgency, setUrgency] = useState("low");

  useEffect(() => {
    if (existingRequest) {
      setUserId(existingRequest.user_id);
      setSkillId(existingRequest.skill_id);
      setMinLevel(existingRequest.min_level);
      setUrgency(existingRequest.urgency);
    }
  }, [existingRequest]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      user_id: userId,
      skill_id: skillId,
      min_level: minLevel,
      urgency,
    };

    try {
      if (existingRequest) {
        await axios.patch(`${API_URL}/requests/${existingRequest.id}`, payload);
      } else {
        await axios.post(`${API_URL}/requests`, payload);
      }
      onSuccess?.();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <form
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-semibold">
        {existingRequest ? "Edit Request" : "Create Request"}
      </h2>

      <input
        type="number"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        type="number"
        placeholder="Skill ID"
        value={skillId}
        onChange={(e) => setSkillId(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        type="number"
        placeholder="Min Level (1-5)"
        value={minLevel}
        onChange={(e) => setMinLevel(Number(e.target.value))}
        className="w-full p-3 border rounded-lg"
        min={1}
        max={5}
        required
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
          onClick={onCancel}
          className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default RequestForm;
