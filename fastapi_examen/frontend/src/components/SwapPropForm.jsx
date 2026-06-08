import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

const SwapPropForm = ({ existingSwapProp, onSuccess, onCancel }) => {
  const [offerId, setOfferId] = useState("");
  const [requestId, setRequestId] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("pending");
  const [proposedHours, setProposedHours] = useState(0);

  useEffect(() => {
    if (existingSwapProp) {
      setOfferId(existingSwapProp.offer_id);
      setRequestId(existingSwapProp.request_id);
      setMessage(existingSwapProp.message);
      setStatus(existingSwapProp.status);
      setProposedHours(existingSwapProp.proposed_hours);
    }
  }, [existingSwapProp]);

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
      if (existingSwapProp) {
        await axios.patch(
          `${API_URL}/swap-proposals/${existingSwapProp.id}`,
          payload,
        );
      } else {
        await axios.post(`${API_URL}/swap-proposals`, payload);
      }
      onSuccess?.();
    } catch (err) {
      console.error(err.response?.data || err);
    }
  };

  return (
    <form
      className="bg-white p-6 rounded-2xl shadow-sm space-y-4"
      onSubmit={handleSubmit}
    >
      <h2 className="text-lg font-semibold">
        {existingSwapProp ? "Edit Proposal" : "Create Proposal"}
      </h2>

      <input
        type="number"
        placeholder="Offer ID"
        value={offerId}
        onChange={(e) => setOfferId(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />
      <input
        type="number"
        placeholder="Request ID"
        value={requestId}
        onChange={(e) => setRequestId(e.target.value)}
        className="w-full p-3 border rounded-lg"
        required
      />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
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
        placeholder="Proposed hours"
        value={proposedHours}
        onChange={(e) => setProposedHours(Number(e.target.value))}
        className="w-full p-3 border rounded-lg"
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

export default SwapPropForm;
