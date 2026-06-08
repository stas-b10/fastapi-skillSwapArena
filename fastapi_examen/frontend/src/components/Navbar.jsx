import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ pageTitle = "Home" }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="bg-linear-to-r from-[#2b2f6a] to-[#1f2559] shadow-md sticky top-0 z-10 select-none">
      <div className="relative flex items-center h-16 px-6 md:px-10">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-white tracking-tight cursor-pointer">
            <Link to="/home">{pageTitle}</Link>
          </h1>
        </div>

        <div className="absolute left-1/2 transform -translate-x-1/2 text-indigo-200 text-sm select-none">
          {today}
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="px-3 py-1 rounded-full bg-white/10 text-indigo-100 text-sm font-medium hidden sm:inline">
            Notifications
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:bg-white/10 px-3 py-1 rounded-full transition">
            <img
              src="/uploads/avatar.jpg"
              alt="Avatar"
              className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-400"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
