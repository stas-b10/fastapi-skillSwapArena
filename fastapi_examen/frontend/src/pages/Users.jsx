import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";

const API_URL = "http://localhost:8000";

function Users() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await axios.get(`${API_URL}/users`);

      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/users/${id}`);

      loadUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="
      grid
      grid-cols-1
      md:grid-cols-2
      lg:grid-cols-3
      gap-6
    "
    >
      {users.map((user) => (
        <UserCard key={user.id} user={user} onDelete={deleteUser} />
      ))}
    </div>
  );
}

export default Users;
