// components/Sidebar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {
  const [openEvents, setOpenEvents] = useState(false);
  const [openAnnouncements, setOpenAnnouncements] = useState(false);
  const [openMembers, setOpenMembers] = useState(false);

  const handleLinkClick = () => {
    if (window.innerWidth < 768) onClose();
  };

  return (
    <>
      {/* Overlay (mobile only) */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64
        bg-gray-900 text-white transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-5 text-xl font-bold border-b border-gray-700">
          Admin Panel
        </div>

        <nav className="p-4 space-y-2">
          {/* Dashboard */}
          <Link
            to="/"
            onClick={handleLinkClick}
            className="block px-3 py-2 rounded hover:bg-gray-700"
          >
            Dashboard
          </Link>

          {/* EVENTS */}
          <div>
            <button
              onClick={() => {
                setOpenEvents(!openEvents);
                setOpenAnnouncements(false);
                setOpenMembers(false);
              }}
              className="w-full flex justify-between px-3 py-2 rounded hover:bg-gray-700"
            >
              <span>Events</span>
              <span className={openEvents ? "rotate-180" : ""}>▾</span>
            </button>

            {openEvents && (
              <div className="ml-4 space-y-1">
                <Link
                  to="/events/list"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded"
                >
                  Event List
                </Link>
                <Link
                  to="/events/create"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded text-blue-400"
                >
                  + Add Event
                </Link>
              </div>
            )}
          </div>

          {/* ANNOUNCEMENTS */}
          <div>
            <button
              onClick={() => {
                setOpenAnnouncements(!openAnnouncements);
                setOpenEvents(false);
                setOpenMembers(false);
              }}
              className="w-full flex justify-between px-3 py-2 rounded hover:bg-gray-700"
            >
              <span>Announcements</span>
              <span className={openAnnouncements ? "rotate-180" : ""}>▾</span>
            </button>

            {openAnnouncements && (
              <div className="ml-4 space-y-1">
                <Link
                  to="/announcements/list"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded"
                >
                  Announcement List
                </Link>
                <Link
                  to="/announcements/create"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded text-blue-400"
                >
                  + Add Announcement
                </Link>
              </div>
            )}
          </div>

          {/* MEMBERS */}
          <div>
            <button
              onClick={() => {
                setOpenMembers(!openMembers);
                setOpenEvents(false);
                setOpenAnnouncements(false);
              }}
              className="w-full flex justify-between px-3 py-2 rounded hover:bg-gray-700"
            >
              <span>Members</span>
              <span className={openMembers ? "rotate-180" : ""}>▾</span>
            </button>

            {openMembers && (
              <div className="ml-4 space-y-1">
                <Link
                  to="/members/list"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded"
                >
                  Member List
                </Link>
                <Link
                  to="/members/create"
                  onClick={handleLinkClick}
                  className="block px-3 py-2 text-sm hover:bg-gray-700 rounded text-blue-400"
                >
                  + Add Member
                </Link>
              </div>
            )}
          </div>
          <Link
            to="/userdata"
            onClick={handleLinkClick}
            className="block px-3 py-2 text-sm hover:bg-gray-700 rounded text-white"
          >
            UserDetail
          </Link>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
