import React from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";

const SkillCard = ({ skill, onDelete }) => {
  const handleDelete = (e) => {
    e.preventDefault();
    onDelete?.(skill.id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-slate-100 overflow-hidden flex flex-col">
      <div className="p-5 flex flex-col flex-1 space-y-3">
        <h3 className="font-semibold text-lg text-slate-900">{skill.name}</h3>
        <p className="text-sm text-slate-600">
          <span className="font-medium">Category:</span> {skill.category}
        </p>

        <div className="mt-auto flex gap-2 pt-3">
          <Link
            to={`/skills/${skill.id}/edit`}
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

export default SkillCard;
