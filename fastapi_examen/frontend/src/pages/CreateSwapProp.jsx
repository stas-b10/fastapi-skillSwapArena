import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8000";

const CreateSwapProp = ({ onSuccess }) => {
  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const offersRes = await axios.get(`${API_URL}/offers`);
        const requestsRes = await axios.get(`${API_URL}/requests`);

        setOffers(offersRes.data);
        setRequests(requestsRes.data);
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

    data.offer_id = Number(data.offer_id);
    data.request_id = Number(data.request_id);
    data.proposed_hours = Number(data.proposed_hours);

    try {
      await axios.post(`${API_URL}/swap-proposals`, data);

      onSuccess?.();
      navigate("/swap-proposals");
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
    >
      <h2 className="text-lg font-semibold">Create Swap Proposal</h2>

      <select name="offer_id" className="w-full p-3 border rounded-lg" required>
        <option value="">Select Offer</option>
        {offers.map((offer) => (
          <option key={offer.id} value={offer.id}>
            Offer #{offer.id} - Level {offer.level}
          </option>
        ))}
      </select>

      <select
        name="request_id"
        className="w-full p-3 border rounded-lg"
        required
      >
        <option value="">Select Request</option>
        {requests.map((req) => (
          <option key={req.id} value={req.id}>
            Request #{req.id} - Min Level {req.min_level}
          </option>
        ))}
      </select>

      <textarea
        name="message"
        placeholder="Message"
        className="w-full p-3 border rounded-lg"
        required
      />

      <select
        name="status"
        className="w-full p-3 border rounded-lg"
        defaultValue="pending"
      >
        <option value="pending">Pending</option>
        <option value="accepted">Accepted</option>
        <option value="rejected">Rejected</option>
      </select>

      <input
        name="proposed_hours"
        type="number"
        placeholder="Proposed Hours"
        className="w-full p-3 border rounded-lg"
        required
        min={1}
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

export default CreateSwapProp;
