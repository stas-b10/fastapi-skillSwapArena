import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

const UserForm = ({ existingUser, onSuccess, onCancel }) => {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState("");
  const [hours, setHours] = useState("");

  useEffect(() => {
    if (existingUser) {
      setName(existingUser.name || "");
      setCity(existingUser.city || "");
      setRating(existingUser.rating || "");
      setHours(existingUser.availability_hours_per_week || "");
    }
  }, [existingUser]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const load = {
      name: name.trim(),
      city: city.trim(),
      rating: Number(rating),
      availability_hours_per_week: Number(hours),
    };

    try {
      if (existingUser) {
        await axios.patch(`${API_URL}/users/${existingUser.id}`, load);
      } else {
        await axios.post(`${API_URL}/users`, load);
      }

      onSuccess?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">
        {existingUser ? "Edit User" : "Create User"}
      </h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />

      <input
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        className="w-full p-3 border rounded-lg"
        min={0}
        max={5}
      />

      <input
        type="number"
        placeholder="Hours per week"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        className="w-full p-3 border rounded-lg"
        min={0}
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

export default UserForm;
