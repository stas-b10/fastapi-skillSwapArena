import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000";

const CreateRequest = ({ onSuccess }) => {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await axios.get(`${API_URL}/users`);
        const skillsRes = await axios.get(`${API_URL}/skills`);

        setUsers(usersRes.data);
        setSkills(skillsRes.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    data.user_id = Number(data.user_id);
    data.skill_id = Number(data.skill_id);
    data.min_level = Number(data.min_level);

    try {
      await axios.post(`${API_URL}/requests`, data);

      onSuccess?.();
      navigate("/requests");
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Create Request</h2>

      <select name="user_id" className="w-full p-3 border rounded-lg" required>
        <option value="">Select User</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} - {user.city}
          </option>
        ))}
      </select>

      <select name="skill_id" className="w-full p-3 border rounded-lg" required>
        <option value="">Select Skill</option>
        {skills.map((skill) => (
          <option key={skill.id} value={skill.id}>
            {skill.name} ({skill.category})
          </option>
        ))}
      </select>

      <input
        name="min_level"
        type="number"
        placeholder="Minimum Level 1-5"
        min={1}
        max={5}
        className="w-full p-3 border rounded-lg"
        required
      />

      <select name="urgency" className="w-full p-3 border rounded-lg" required>
        <option value="">Select Urgency</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button
        type="submit"
        className="cursor-pointer bg-blue-600 text-white py-3 rounded-xl w-full hover:bg-blue-700"
      >
        Create
      </button>
    </form>
  );
};

export default CreateRequest;
