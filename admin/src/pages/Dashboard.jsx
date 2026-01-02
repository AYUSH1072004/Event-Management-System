// pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

const StatCard = ({ title, value, to, gradient, icon }) => {
  return (
    <Link
      to={to}
      className={`
        relative overflow-hidden rounded-2xl p-6 text-white
        ${gradient}
        shadow-md
        transition-all duration-300
        hover:shadow-xl hover:-translate-y-1
        group
      `}
    >
      {/* Background glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{title}</p>
          <h3 className="text-4xl font-bold mt-2">{value}</h3>
        </div>

        <div className="text-4xl opacity-90">{icon}</div>
      </div>

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30" />
    </Link>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    upcomingEvents: 0,
    announcements: 0,
    members: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventRes, announcementRes, memberRes] = await Promise.all([
        api.get("/api/events"),
        api.get("/api/announcements"),
        api.get("/api/members"),
      ]);

      const upcoming = eventRes.data.upcoming?.length || 0;
      const recent = eventRes.data.recent?.length || 0;
      const past = eventRes.data.past?.length || 0;

      setStats({
        totalEvents: upcoming + recent + past,
        upcomingEvents: upcoming,
        announcements: announcementRes.data.data?.length || 0,
        members: memberRes.data.data?.length || 0,
      });
    } catch (error) {
      console.error("Dashboard load failed", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500 animate-pulse">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800">Welcome Back 👋</h2>
        <p className="text-gray-500 mt-1">
          Here’s what’s happening in your system today
        </p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Events"
          value={stats.totalEvents}
          to="/events/list"
          gradient="bg-gradient-to-br from-blue-500 to-indigo-600"
          icon="📅"
        />

        <StatCard
          title="Announcements"
          value={stats.announcements}
          to="/announcements/list"
          gradient="bg-gradient-to-br from-purple-500 to-fuchsia-600"
          icon="📢"
        />

        <StatCard
          title="Members"
          value={stats.members}
          to="/members/list"
          gradient="bg-gradient-to-br from-orange-500 to-red-500"
          icon="👥"
        />
      </div>
    </div>
  );
};

export default Dashboard;
