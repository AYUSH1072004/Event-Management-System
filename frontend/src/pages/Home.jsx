import { useEffect, useState } from "react";
import api from "../api/axios";

// COMPONENTS
import AnnouncementList from "../components/Announcemets/AnnouncementList";
import EventList from "../components/Events/EventList";
import MemberList from "../components/Members/MemberList";

function Home() {
  const [events, setEvents] = useState({
    upcoming: [],
    recent: [],
    past: [],
  });

  const [announcements, setAnnouncements] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [eventsRes, announcementsRes, membersRes] = await Promise.all([
          api.get("/api/events"),
          api.get("/api/announcements"),
          api.get("/api/members"),
        ]);

        setEvents({
          upcoming: eventsRes.data.upcoming || [],
          recent: eventsRes.data.recent || [],
          past: eventsRes.data.past || [],
        });

        setAnnouncements(announcementsRes.data.data || []);
        setMembers(membersRes.data.data || []);
      } catch (error) {
        console.error("Home data fetch failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <>
      {/* ==================== HERO / HEADER IMAGE ==================== */}
      <div className="relative h-[70vh] min-h-[500px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=90')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/10"></div>

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <div className="max-w-4xl">
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Welcome to Our Community
            </h1>
            <p className="mb-10 text-xl font-light text-gray-200 md:text-2xl">
              Connect • Learn • Grow • Celebrate Together
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="/events"
                className="rounded-full bg-indigo-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-indigo-700 hover:shadow-xl"
              >
                Explore Events
              </a>
              <a
                href="/members"
                className="rounded-full bg-white/20 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition hover:bg-white/30"
              >
                Meet Our Members
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="space-y-16 md:space-y-20 pt-10 md:pt-16">
        {/* 1. ANNOUNCEMENTS */}
        <section className="rounded-2xl bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <h3 className="mb-8 flex items-center border-b border-blue-100 pb-4 text-3xl font-bold text-gray-900 dark:border-blue-900/30 dark:text-gray-100">
            <span className="mr-3 text-blue-600 dark:text-blue-400">🔔</span>
            Announcements
          </h3>

          {loading ? (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              Loading announcements...
            </p>
          ) : announcements.length > 0 ? (
            <AnnouncementList
              announcements={announcements}
              limit={3}
              showMore
              moreLink="/announcements"
            />
          ) : (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              No announcements available right now.
            </p>
          )}
        </section>

        {/* 2. UPCOMING EVENTS */}
        <section className="rounded-2xl bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <h3 className="mb-8 flex items-center border-b border-green-100 pb-4 text-3xl font-bold text-gray-900 dark:border-green-900/30 dark:text-gray-100">
            <span className="mr-3 text-green-600 dark:text-green-400">🚀</span>
            Upcoming Events
          </h3>

          {events.upcoming.length > 0 ? (
            <EventList
              events={events.upcoming}
              limit={3}
              showMore
              moreLink="/events?type=upcoming"
            />
          ) : (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              No upcoming events scheduled.
            </p>
          )}
        </section>

        {/* 3. RECENT EVENTS */}
        <section className="rounded-2xl bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <h3 className="mb-8 flex items-center border-b border-orange-100 pb-4 text-3xl font-bold text-gray-900 dark:border-orange-900/30 dark:text-gray-100">
            <span className="mr-3 text-orange-600 dark:text-orange-400">
              🔥
            </span>
            Recent Events
          </h3>

          {events.recent.length > 0 ? (
            <EventList
              events={events.recent}
              limit={4}
              showMore
              moreLink="/events?type=recent"
            />
          ) : (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              No recent events to show.
            </p>
          )}
        </section>

        {/* 4. PAST EVENTS */}
        <section className="rounded-2xl bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <h3 className="mb-8 flex items-center border-b border-purple-100 pb-4 text-3xl font-bold text-gray-900 dark:border-purple-900/30 dark:text-gray-100">
            <span className="mr-3 text-purple-600 dark:text-purple-400">
              📦
            </span>
            Past Events
          </h3>

          {events.past.length > 0 ? (
            <EventList
              events={events.past}
              limit={4}
              showMore
              moreLink="/events?type=past"
            />
          ) : (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              No past events archived yet.
            </p>
          )}
        </section>

        {/* 5. MEMBERS */}
        <section className="rounded-2xl bg-white/90 p-8 shadow-xl backdrop-blur-sm dark:bg-gray-800/80 border border-gray-200/60 dark:border-gray-700/50">
          <h3 className="mb-8 flex items-center border-b border-indigo-100 pb-4 text-3xl font-bold text-gray-900 dark:border-indigo-900/30 dark:text-gray-100">
            <span className="mr-3 text-indigo-600 dark:text-indigo-400">
              👥
            </span>
            Our Members
          </h3>

          {members.length > 0 ? (
            <MemberList
              members={members}
              limit={6}
              showMore
              moreLink="/members"
            />
          ) : (
            <p className="py-12 text-center text-lg text-gray-500 dark:text-gray-400">
              No members found yet.
            </p>
          )}
        </section>
      </div>
    </>
  );
}

export default Home;
