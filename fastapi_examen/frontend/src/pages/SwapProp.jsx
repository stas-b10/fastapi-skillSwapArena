import React, { useState, useEffect } from "react";
import axios from "axios";
import SwapPropCard from "../components/SwapPropCard";

const API_URL = "http://localhost:8000";

function SwapProp() {
  const [swapProps, setSwapProps] = useState([]);

  const loadSwapProps = async () => {
    try {
      const res = await axios.get(`${API_URL}/swap-proposals`);
      setSwapProps(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSwapProps();
  }, []);

  const deleteSwapProp = async (id) => {
    try {
      await axios.delete(`${API_URL}/swap-proposals/${id}`);
      loadSwapProps();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {swapProps.map((s) => (
        <SwapPropCard key={s.id} swapProp={s} onDelete={deleteSwapProp} />
      ))}
    </div>
  );
}

export default SwapProp;
