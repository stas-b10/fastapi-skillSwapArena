import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState("");
  const [hours, setHours] = useState("");

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const res = await axios.get(`${API_URL}/users/${id}`);
      const u = res.data;

      setUser(u);
      setUserId(u.id);
      setCreatedAt(u.created_at); 
      setName(u.name || "");
      setCity(u.city || "");
      setRating(u.rating || 0);
      setHours(u.availability_hours_per_week || 0);

      setLoading(false);
    } catch (err) {
      setError("Failed to load user");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // payload must include id and created_at
    const payload = {
      id: userId,
      name: name.trim(),
      city: city.trim(),
      rating: parseFloat(rating) || 0,
      availability_hours_per_week: parseInt(hours) || 0,
      created_at: createdAt,
    };

    try {
      await axios.patch(`${API_URL}/users/${id}`, payload);
      navigate("/users");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.detail || "Failed to update user");
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold">Edit User</h2>

        {error && <div className="text-red-500">{error}</div>}

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
          className="w-full p-3 border rounded-lg"
          required
        />

        <input
          type="number"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating"
          className="w-full p-3 border rounded-lg"
          min={0}
          max={5}
        />

        <input
          type="number"
          value={hours}
          onChange={(e) => setHours(e.target.value)}
          placeholder="Hours per week"
          className="w-full p-3 border rounded-lg"
          min={0}
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 
            text-white py-3 rounded-xl 
            hover:bg-blue-700"
          >
            Save
          </button>

          <button
            type="button"
            onClick={() => navigate("/users")}
            className="flex-1 bg-gray-200 
            py-3 rounded-xl 
            hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditUser;
