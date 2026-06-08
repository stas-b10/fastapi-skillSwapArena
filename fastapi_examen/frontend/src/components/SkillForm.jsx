import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

const SkillForm = ({ existingSkill, onSuccess, onCancel }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (existingSkill) {
      setName(existingSkill.name || "");
      setCategory(existingSkill.category || "");
    }
  }, [existingSkill]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name: name.trim(), category: category.trim() };

    try {
      if (existingSkill) {
        await axios.patch(`${API_URL}/skills/${existingSkill.id}`, payload);
      } else {
        await axios.post(`${API_URL}/skills`, payload);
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
        {existingSkill ? "Edit Skill" : "Create Skill"}
      </h2>

      <input
        type="text"
        placeholder="Skill Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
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
          onClick={onCancel}
          className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default SkillForm;
