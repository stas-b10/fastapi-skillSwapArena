import React from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const OfferCard = ({ offer, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    onDelete?.(offer.id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <h3 className="font-semibold text-lg text-slate-900">
          Offer by User {offer.user_id}
        </h3>
        <p className="text-sm text-slate-600">
          <span className="font-medium">Skill ID:</span> {offer.skill_id}
        </p>
        <p className="text-sm">
          <span className="font-medium">Level:</span> {offer.level}
        </p>
        <p className="text-sm">
          <span className="font-medium">Active:</span>{" "}
          {offer.is_active ? "Yes" : "No"}
        </p>
        <p className="text-sm">
          <span className="font-medium">Description:</span> {offer.description}
        </p>

        <div className="mt-auto flex gap-2 pt-3">
          <Link
            to={`/offers/${offer.id}/edit`}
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

export default OfferCard;
