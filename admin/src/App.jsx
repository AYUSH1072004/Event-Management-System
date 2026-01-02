// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./Layout/AdminLayout";
import Dashboard from "./pages/Dashboard";

// Events
import EventForm from "./components/Events/EventForm";
import EventList from "./components/Events/EventList";
import EditEvent from "./components/Events/EditEvent";
import ViewEvent from "./components/Events/EventView";

// Announcements
import AnnouncementForm from "./components/Announcement/AnnouncementForm";
import AnnouncementList from "./components/Announcement/AnnouncementList";
import EditAnnouncement from "./components/Announcement/EditAnnouncement";
import ViewAnnouncement from "./components/Announcement/AnnouncementView";

// Members
import MemberForm from "./components/Members/MemberForm";
import MemberList from "./components/Members/MemberList";
import EditMember from "./components/Members/EditMember";
import ViewMember from "./components/Members/MemberView";
import UserDetailList from "./components/UserDetail/UserDetailList";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />

        {/* EVENTS */}
        <Route path="events">
          <Route path="list" element={<EventList />} />
          <Route path="create" element={<EventForm />} />
          <Route path="edit/:id" element={<EditEvent />} />
          <Route path="view/:id" element={<ViewEvent />} />
        </Route>

        {/* ANNOUNCEMENTS */}
        <Route path="announcements">
          <Route path="list" element={<AnnouncementList />} />
          <Route path="create" element={<AnnouncementForm />} />
          <Route path="edit/:id" element={<EditAnnouncement />} />
          <Route path="view/:id" element={<ViewAnnouncement />} />
        </Route>

        {/* MEMBERS */}
        <Route path="members">
          <Route path="list" element={<MemberList />} />
          <Route path="create" element={<MemberForm />} />
          <Route path="edit/:id" element={<EditMember />} />
          <Route path="view/:id" element={<ViewMember />} />
        </Route>

        <Route path="userdata" element={<UserDetailList />} />
      </Route>
    </Routes>
  );
};

export default App;
