import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Home", path: "/Home" },
    { name: "Users", path: "/users" },
    { name: "Skills", path: "/skills" },
    { name: "Offers", path: "/offers" },
    { name: "Requests", path: "/requests" },
    { name: "Swap Proposals", path: "/swap-proposals" },
    { name: "Matching", path: "/matching" },
    { name: "Analytics", path: "/analytics" },
    { name: "Recommendations", path: "/recommendations" },
  ];

  const activeClass ="bg-indigo-500/20 text-white border-l-4 border-indigo-400";
  const inactiveClass ="text-indigo-300 hover:text-white hover:bg-indigo-500/20 hover:border-l-4 hover:border-indigo-400 transition-all";

  return (
    <aside className="flex flex-col w-64 min-h-screen bg-[#1f2559] text-indigo-100 shadow-xl select-none">
      <div className="p-6 border-b border-white/10 flex items-center gap-3">
        <h1 className="text-xl font-semibold text-white">SkillSwap Arena</h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        <p className="text-indigo-300 mb-4 mt-1 px-4 uppercase text-xs tracking-widest">
          Menu
        </p>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-lg font-medium ${
                isActive ? activeClass : inactiveClass
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-4 border-t border-white/10 text-indigo-300 text-sm">
        &copy; {new Date().getFullYear()} SkillSwap Arena
      </div>
    </aside>
  );
};

export default Sidebar;
