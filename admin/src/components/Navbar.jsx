// components/Navbar.jsx
import React from "react";

const Navbar = ({ onMenuClick }) => {
  return (
    <header className="h-16 bg-white shadow flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Menu button for ALL screens */}
        <button onClick={onMenuClick} className="text-2xl font-bold">
          ☰
        </button>

        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">Admin</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-9 h-9 rounded-full"
        />
      </div>
    </header>
  );
};

export default Navbar;
