import { Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import FilteredEvents from "./components/Events/AllEvent"; // or rename to EventsPage if you prefer
import AllAnnouncements from "./components/Announcemets/AllAnnouncements";
// import MembersPage from "./components/Announcemets/AllAnnouncements"; // ← add this (create this page if not exists)
import AllMembers from "./components/Members/AllMembers";
import RegisterForm from "./components/RegistareForm/RegisterForm";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Events & filtered views */}
        <Route path="/events" element={<FilteredEvents />} />
        {/* Optional: you can also keep separate routes if you prefer */}
        {/* <Route path="/events/upcoming" element={<FilteredEvents type="upcoming" />} /> */}
        {/* <Route path="/events/recent" element={<FilteredEvents type="recent" />} /> */}
        {/* <Route path="/events/past" element={<FilteredEvents type="past" />} /> */}

        {/* Announcements */}
        <Route path="/announcements" element={<AllAnnouncements />} />

        {/* Members */}
        <Route path="/members" element={<AllMembers />} />

        <Route path="/register" element={<RegisterForm />} />

        {/* Optional: 404 page or redirect */}
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </MainLayout>
  );
}

export default App;
