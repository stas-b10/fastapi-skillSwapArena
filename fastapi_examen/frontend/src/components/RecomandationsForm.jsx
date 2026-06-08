import React, { useState } from "react";

const RecommendationForm = ({ onSearch, users }) => {
  const [userId, setUserId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId) return;

    onSearch(userId);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Get Recommendations</h2>

      <select
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      >
        <option value="">Select User</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} ({user.city})
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="cursor-pointer w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
      >
        Search
      </button>
    </form>
  );
};

export default RecommendationForm;
