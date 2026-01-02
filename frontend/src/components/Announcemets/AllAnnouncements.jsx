import { useEffect, useState } from "react";
import api from "../../api/axios";
import AnnouncementList from "./AnnouncementList";

const AllAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const res = await api.get("/api/announcements");
        setAnnouncements(res.data.data || []);
      } catch (error) {
        console.error("Failed to fetch announcements", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-8">All Announcements</h2>

      {loading ? (
        <p className="text-gray-500">Loading announcements...</p>
      ) : announcements.length > 0 ? (
        <AnnouncementList announcements={announcements} />
      ) : (
        <p className="text-gray-500">No announcements found</p>
      )}
    </div>
  );
};

export default AllAnnouncements;
