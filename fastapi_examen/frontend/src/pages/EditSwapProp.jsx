import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:8000";

function EditSwapProp() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [swapProp, setSwapProp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [offerId, setOfferId] = useState("");
  const [requestId, setRequestId] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("pending");
  const [proposedHours, setProposedHours] = useState(0);

  useEffect(() => {
    loadSwapProp();
  }, []);

  const loadSwapProp = async () => {
    try {
      const res = await axios.get(`${API_URL}/swap-proposals/${id}`);
      const s = res.data;
      setSwapProp(s);
      setOfferId(s.offer_id ?? "");
      setRequestId(s.request_id ?? "");
      setMessage(s.message ?? "");
      setStatus(s.status ?? "pending");
      setProposedHours(s.proposed_hours ?? 1);
      setLoading(false);
    } catch {
      setError("Failed to load proposal");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      offer_id: offerId,
      request_id: requestId,
      message,
      status,
      proposed_hours: proposedHours,
    };
    try {
      await axios.patch(`${API_URL}/swap-proposals/${id}`, payload);
      navigate("/swap-proposals");
    } catch (err) {
      console.error(err.response?.data);
      setError(err.response?.data?.detail || "Failed to update proposal");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-4"
      >
        <h2 className="text-xl font-semibold">Edit Swap Proposal</h2>

        <input
          type="number"
          value={offerId}
          onChange={(e) =>
            setOfferId(e.target.value ? Number(e.target.value) : "")
          }
          placeholder="Offer ID"
          className="w-full p-3 border rounded-lg"
          min={1}
        />
        <input
          type="number"
          value={requestId}
          onChange={(e) =>
            setRequestId(e.target.value ? Number(e.target.value) : "")
          }
          placeholder="Request ID"
          className="w-full p-3 border rounded-lg"
          min={1}
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message"
          className="w-full p-3 border rounded-lg"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full p-3 border rounded-lg"
        >
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
        <input
          type="number"
          value={proposedHours}
          onChange={(e) => setProposedHours(Number(e.target.value))}
          placeholder="Proposed Hours"
          className="w-full p-3 border rounded-lg"
          min={1}
          max={24}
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
            onClick={() => navigate("/swap-proposals")}
            className="flex-1 bg-gray-200 py-3 rounded-xl hover:bg-gray-300"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditSwapProp;
