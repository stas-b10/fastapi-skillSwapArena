import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000";

const CreateSkill = ({ onSuccess }) => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      await axios.post(`${API_URL}/skills`, data);

      e.target.reset();
      onSuccess?.();

      navigate("/skills");
    } catch (err) {
      console.error("Error creating skill:", err.response?.data || err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Create Skill</h2>
      <input
        name="name"
        placeholder="Skill Name"
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        name="category"
        placeholder="Category"
        className="w-full p-3 border rounded-lg"
        required
      />
      <button
        type="submit"
        className="cursor-pointer bg-blue-600 text-white py-3 rounded-xl w-full hover:bg-blue-700"
      >
        Create
      </button>
    </form>
  );
};

export default CreateSkill;
