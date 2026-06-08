import React from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const SwapPropCard = ({ swapProp, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    onDelete?.(swapProp.id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <h3 className="font-semibold text-lg text-slate-900">
          Proposal for Offer {swapProp.offer_id} / Request {swapProp.request_id}
        </h3>
        <p className="text-sm">
          <span className="font-medium">Message:</span> {swapProp.message}
        </p>
        <p className="text-sm">
          <span className="font-medium">Status:</span> {swapProp.status}
        </p>
        <p className="text-sm">
          <span className="font-medium">Proposed hours:</span>{" "}
          {swapProp.proposed_hours}
        </p>

        <div className="mt-auto flex gap-2 pt-3">
          <Link
            to={`/swap-proposals/${swapProp.id}/edit`}
            className="flex-1 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition flex justify-center items-center gap-2"
          >
            <FaEdit />
          </Link>

          <button
            onClick={handleDelete}
            className="flex-1 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition flex justify-center items-center gap-2 cursor-pointer"
          >
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SwapPropCard;
