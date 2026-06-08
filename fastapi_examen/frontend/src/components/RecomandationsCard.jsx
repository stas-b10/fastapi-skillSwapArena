import React from "react";

const RecommendationCard = ({ rec }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border p-5 space-y-3">
      <h3 className="font-semibold text-lg">Skill ID: {rec.skill_id}</h3>

      <p>
        <b>Level:</b> {rec.level}
      </p>

      <p>
        <b>User Rating:</b> {rec.rating}
      </p>

      <p>
        <b>User ID:</b> {rec.user_id}
      </p>

      {rec.description && (
        <p className="text-sm text-gray-600">{rec.description}</p>
      )}
    </div>
  );
};

export default RecommendationCard;
