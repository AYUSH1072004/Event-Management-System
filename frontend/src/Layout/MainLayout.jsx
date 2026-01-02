import Navbar from "../components/Navbar";

export default function MainLayout({ children }) {
  return (
    <div
      className="
        min-h-screen
        bg-gradient-to-br
        from-purple-50 via-white to-indigo-50
        dark:from-purple-950 dark:via-gray-900 dark:to-indigo-950
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
    >
      {/* Navbar stays sticky-friendly & responsive */}
      <Navbar />

      {/* Main Content */}
      <main
        className="
          max-w-7xl
          mx-auto
          px-4 sm:px-6 lg:px-8
          py-6 sm:py-8 lg:py-10
        "
      >
        {children}
      </main>
    </div>
  );
}
