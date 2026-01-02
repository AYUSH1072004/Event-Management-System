import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaChevronDown, FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import useTheme from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [eventOpen, setEventOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const goTo = (path) => {
    setEventOpen(false);
    setMobileOpen(false);
    navigate(path);
  };

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white"
        : "text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-gray-200/80 dark:bg-gray-800/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="flex justify-between items-center px-4 sm:px-6 py-4 max-w-7xl mx-auto">
        {/* LOGO */}
        <h1
          onClick={() => goTo("/")}
          className="text-xl sm:text-2xl font-bold cursor-pointer text-gray-900 dark:text-white"
        >
          MyApp
        </h1>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          {/* EVENTS */}
          <div className="relative">
            <button
              onClick={() => setEventOpen(!eventOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
            >
              Events <FaChevronDown className="text-xs opacity-70" />
            </button>

            {eventOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border dark:border-gray-700 overflow-hidden">
                {[
                  ["All Events", "/events"],
                  ["Upcoming", "/events?type=upcoming"],
                  ["Recent", "/events?type=recent"],
                  ["Past", "/events?type=past"],
                ].map(([label, path]) => (
                  <button
                    key={label}
                    onClick={() => goTo(path)}
                    className="w-full text-left px-5 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/announcements" className={linkClass}>
            Announcements
          </NavLink>
          <NavLink to="/members" className={linkClass}>
            Members
          </NavLink>
          <NavLink to="/register" className={linkClass}>
            Register
          </NavLink>

          {/* THEME */}
          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-full bg-gray-300 dark:bg-gray-700"
          >
            {theme === "light" ? (
              <FaMoon className="text-gray-800" />
            ) : (
              <FaSun className="text-yellow-400" />
            )}
          </button>
        </div>

        {/* MOBILE BUTTONS */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-300 dark:bg-gray-700"
          >
            {theme === "light" ? (
              <FaMoon className="text-gray-800" />
            ) : (
              <FaSun className="text-yellow-400" />
            )}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-md bg-gray-300 dark:bg-gray-700"
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-gray-200 dark:bg-gray-800">
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className={linkClass}
          >
            Home
          </NavLink>

          <button
            onClick={() => setEventOpen(!eventOpen)}
            className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-700"
          >
            Events <FaChevronDown />
          </button>

          {eventOpen && (
            <div className="ml-4 space-y-1">
              {[
                ["All Events", "/events"],
                ["Upcoming", "/events?type=upcoming"],
                ["Recent", "/events?type=recent"],
                ["Past", "/events?type=past"],
              ].map(([label, path]) => (
                <button
                  key={label}
                  onClick={() => goTo(path)}
                  className="block w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-300 dark:hover:bg-gray-700"
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          <NavLink
            to="/announcements"
            onClick={() => setMobileOpen(false)}
            className={linkClass}
          >
            Announcements
          </NavLink>
          <NavLink
            to="/members"
            onClick={() => setMobileOpen(false)}
            className={linkClass}
          >
            Members
          </NavLink>
          <NavLink
            to="/register"
            onClick={() => setMobileOpen(false)}
            className={linkClass}
          >
            Register
          </NavLink>
        </div>
      )}
    </nav>
  );
}
