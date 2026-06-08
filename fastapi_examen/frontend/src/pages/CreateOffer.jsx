import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000";

const CreateOffer = ({ onSuccess }) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [skills, setSkills] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    data.level = Number(data.level);
    data.is_active = data.is_active === "on" ? true : false;

    try {
      await axios.post(`${API_URL}/offers`, data);
      onSuccess?.();
      navigate("/offers");
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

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

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Create Offer</h2>
      <select name="user_id" className="w-full p-3 border rounded-lg" required>
        <option value="">Select User</option>
        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name} (ID: {user.id})
          </option>
        ))}
      </select>
      <select name="skill_id" className="w-full p-3 border rounded-lg" required>
        <option value="">Select Skill</option>
        {skills.map((skill) => (
          <option key={skill.id} value={skill.id}>
            {skill.name} (ID: {skill.id})
          </option>
        ))}
      </select>
      <input
        name="level"
        type="number"
        placeholder="Level 1-5"
        min={1}
        max={5}
        className="w-full p-3 border rounded-lg"
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        className="w-full p-3 border rounded-lg"
        required
      />
      <label className="flex items-center gap-2">
        <input name="is_active" type="checkbox" /> Active
      </label>
      <button
        type="submit"
        className="cursor-pointer bg-blue-600 text-white py-3 rounded-xl w-full hover:bg-blue-700"
      >
        Create
      </button>
    </form>
  );
};

export default CreateOffer;
