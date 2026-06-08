import React, { useState, useEffect } from "react";
import axios from "axios";
import OfferCard from "../components/OfferCard";

const API_URL = "http://localhost:8000";

function Offers() {
  const [offers, setOffers] = useState([]);

  const loadOffers = async () => {
    try {
      const res = await axios.get(`${API_URL}/offers`);
      setOffers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOffers();
  }, []);

  const deleteOffer = async (id) => {
    try {
      await axios.delete(`${API_URL}/offers/${id}`);
      loadOffers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {offers.map((offer) => (
        <OfferCard key={offer.id} offer={offer} onDelete={deleteOffer} />
      ))}
    </div>
  );
}

export default Offers;
