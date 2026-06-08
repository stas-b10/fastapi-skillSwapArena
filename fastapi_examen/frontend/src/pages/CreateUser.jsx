import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000";

const CreateUser = ({ onSuccess }) => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    if (data.rating) data.rating = Number(data.rating);
    else delete data.rating;

    if (data.availability_hours_per_week)
      data.availability_hours_per_week = Number(
        data.availability_hours_per_week,
      );
    else delete data.availability_hours_per_week;

    try {
      await axios.post(`${API_URL}/users`, data, {
        headers: { "Content-Type": "application/json" },
      });

      onSuccess?.();

      navigate("/users");
    } catch (err) {
      console.error("Error creating user:", err.response?.data || err);
      alert("Failed to create user. Check console for details.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Create User</h2>

      <input
        name="name"
        placeholder="Name"
        className="w-full p-3 border rounded-lg"
        required
      />

      <input
        name="city"
        placeholder="City"
        className="w-full p-3 border rounded-lg"
        required
      />

      <input
        name="rating"
        type="number"
        placeholder="Rating"
        className="w-full p-3 border rounded-lg"
        min={0}
        step={0.1}
      />

      <input
        name="availability_hours_per_week"
        type="number"
        placeholder="Hours per week"
        className="w-full p-3 border rounded-lg"
        min={0}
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

export default CreateUser;
