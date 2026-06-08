import React, { useState, useEffect } from "react";
import axios from "axios";
import RecomandationsCard from "../components/RecomandationsCard";
import RecomandationsForm from "../components/RecomandationsForm";

const API_URL = "http://localhost:8000";

function RecommendationsPage() {
  const [recs, setRecs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecs = async (userId) => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(`${API_URL}/recommendations/${userId}`);

      setRecs(res.data);
    } catch (err) {
      console.error(err);
      setError("User not found or no recommendations.");
      setRecs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(`${API_URL}/users`);
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="space-y-6 p-6">
      <RecomandationsForm onSearch={fetchRecs} users={users} />

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {recs.length === 0 && !loading && (
        <p className="text-gray-500">No recommendations yet.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recs.map((r, index) => (
          <RecomandationsCard key={index} rec={r} />
        ))}
      </div>
    </div>
  );
}

export default RecommendationsPage;
