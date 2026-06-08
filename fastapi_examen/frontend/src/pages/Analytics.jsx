import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8000";

function Analytics() {
  const [data, setData] = useState(null);

  const loadAnalytics = async () => {
    try {
      const res = await axios.get(`${API_URL}/analytics/market`);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  if (!data) {
    return <p className="text-center mt-10">Loading analytics...</p>;
  }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Platform Overview</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow border">
            <p className="text-slate-500">Total Users</p>
            <h3 className="text-3xl font-bold">{data.total_users}</h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border">
            <p className="text-slate-500">Total Offers</p>
            <h3 className="text-3xl font-bold">{data.total_offers}</h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border">
            <p className="text-slate-500">Total Requests</p>
            <h3 className="text-3xl font-bold">{data.total_requests}</h3>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Top 5 Demanded Skills</h2>

        <div className="bg-white rounded-2xl shadow border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Skill</th>
                <th className="p-3">Requests</th>
              </tr>
            </thead>
            <tbody>
              {data.top_5_demanded_skills.map((s, i) => (
                <tr key={i} className="border-t">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.requests_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Most Unbalanced Skills</h2>

        <div className="bg-white rounded-2xl shadow border overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">Skill</th>
                <th className="p-3">Requests</th>
                <th className="p-3">Offers</th>
                <th className="p-3">Ratio</th>
              </tr>
            </thead>
            <tbody>
              {data.most_unbalanced_skills.map((s, i) => (
                <tr key={i} className="border-t">
                  <td className="p-3">{s.name}</td>
                  <td className="p-3">{s.requests_count}</td>
                  <td className="p-3">{s.offers_count}</td>
                  <td className="p-3 text-blue-600 font-semibold">
                    {s.demand_supply_ratio
                      ? s.demand_supply_ratio.toFixed(2)
                      : "N/A"}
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

export default Analytics;
