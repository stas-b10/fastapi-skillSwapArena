import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

function Matching() {
  const [matches, setMatches] = useState([]);

  const loadMatches = async () => {
    try {
      const res = await axios.get(`${API_URL}/matching`);

      const sorted = res.data.sort(
        (a, b) => b.compatibility_score - a.compatibility_score,
      );

      setMatches(sorted);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMatches();
  }, []);

  if (!matches.length) {
    return <p className="text-center mt-10">No matches found</p>;
  }

  const topMatches = matches.slice(0, 3);

  return (
    <div className="p-6 space-y-10">
      <div>
        <h2 className="text-3xl font-bold mb-6"> Top Matches</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topMatches.map((m, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 border border-slate-100"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {m.skill_name}
              </h3>

              <p className="text-sm text-slate-600"> {m.city}</p>

              <div className="mt-3 space-y-1 text-sm">
                <p>
                  Offer Level: <b>{m.offer_level}</b>
                </p>
                <p>
                  Required: <b>{m.request_min_level}</b>
                </p>
                <p>
                  Rating: <b>{m.user_rating}</b>
                </p>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Compatibility</span>
                  <span>{m.compatibility_score}%</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      m.compatibility_score >= 80
                        ? "bg-green-500"
                        : m.compatibility_score >= 50
                          ? "bg-yellow-500"
                          : "bg-red-500"
                    }`}
                    style={{ width: `${m.compatibility_score}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">All Matches</h2>

        <div className="bg-white rounded-2xl shadow border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Skill</th>
                <th className="p-3">City</th>
                <th className="p-3">Offer</th>
                <th className="p-3">Request</th>
                <th className="p-3">Rating</th>
                <th className="p-3">Score</th>
              </tr>
            </thead>

            <tbody>
              {matches.map((m, i) => (
                <tr
                  key={i}
                  className={`border-t hover:bg-slate-50 ${
                    m.compatibility_score >= 80 ? "bg-green-50" : ""
                  }`}
                >
                  <td className="p-3">{m.skill_name}</td>
                  <td className="p-3">{m.city}</td>
                  <td className="p-3">{m.offer_level}</td>
                  <td className="p-3">{m.request_min_level}</td>
                  <td className="p-3">{m.user_rating}</td>

                  <td className="p-3 font-semibold">
                    <span
                      className={`px-2 py-1 rounded-lg text-white text-sm ${
                        m.compatibility_score >= 80
                          ? "bg-green-500"
                          : m.compatibility_score >= 50
                            ? "bg-yellow-500"
                            : "bg-red-500"
                      }`}
                    >
                      {m.compatibility_score}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Matching;
