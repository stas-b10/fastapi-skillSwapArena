import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

const OfferForm = ({ existingOffer, onSuccess, onCancel }) => {
  const [userId, setUserId] = useState("");
  const [skillId, setSkillId] = useState("");
  const [level, setLevel] = useState(1);
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (existingOffer) {
      setUserId(existingOffer.user_id);
      setSkillId(existingOffer.skill_id);
      setLevel(existingOffer.level);
      setDescription(existingOffer.description);
      setIsActive(existingOffer.is_active);
    }
  }, [existingOffer]);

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
      if (existingOffer) {
        await axios.patch(`${API_URL}/offers/${existingOffer.id}`, payload);
      } else {
        await axios.post(`${API_URL}/offers`, payload);
      }

      onSuccess?.();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">
        {existingOffer ? "Edit Offer" : "Create Offer"}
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
        placeholder="Level (1-5)"
        value={level}
        onChange={(e) => setLevel(Number(e.target.value))}
        className="w-full p-3 border rounded-lg"
        min={1}
        max={5}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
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
          onClick={onCancel}
          className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default OfferForm;
