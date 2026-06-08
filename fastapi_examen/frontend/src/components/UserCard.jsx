import React from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaUser } from "react-icons/fa";

const API_URL = "http://localhost:8000";

const UserCard = ({ user, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    onDelete?.(user.id);
  };

  return (
    <div
      className="bg-white rounded-2xl shadow-sm hover:shadow-xl 
    transition border border-slate-100 overflow-hidden flex flex-col"
    >
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <div className="flex items-center gap-2">
          <FaUser className="text-blue-500" />
          <h3 className="font-semibold text-lg text-slate-900">{user.name}</h3>
        </div>

        <p className="text-sm text-slate-600">
          <span className="font-medium">City:</span> {user.city}
        </p>

        <p className="text-sm">
          <span className="font-medium">Rating:</span>
          <span className="text-green-600 font-semibold ml-1">
            {user.rating}
          </span>
        </p>

        <p className="text-sm">
          <span className="font-medium">Available hours:</span>
          <span className="ml-1">
            {user.availability_hours_per_week} h/week
          </span>
        </p>

        {user.offers && (
          <div className="text-sm">
            <span className="font-medium">Active offers:</span>

            <span className="ml-1 text-blue-600 font-semibold">
              {user.offers.length}
            </span>
          </div>
        )}

        {user.requests && (
          <div className="text-sm">
            <span className="font-medium">Requests:</span>

            <span className="ml-1 text-purple-600 font-semibold">
              {user.requests.length}
            </span>
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-3">
          <Link
            to={`/users/${user.id}/edit`}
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

export default UserCard;
