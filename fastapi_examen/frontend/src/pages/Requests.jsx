import React, { useState, useEffect } from "react";
import axios from "axios";
import RequestCard from "../components/RequestCard";

const API_URL = "http://localhost:8000";

function Requests() {
  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    try {
      const res = await axios.get(`${API_URL}/requests`);
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const deleteRequest = async (id) => {
    try {
      await axios.delete(`${API_URL}/requests/${id}`);
      loadRequests();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {requests.map((r) => (
        <RequestCard key={r.id} request={r} onDelete={deleteRequest} />
      ))}
    </div>
  );
}

export default Requests;
