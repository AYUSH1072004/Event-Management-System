import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider, useThemeContext } from "./context/ThemeContext.jsx";

// ✅ react-toastify
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

/* 🔔 Toast Wrapper to access theme */
const ToastWrapper = () => {
  const { theme } = useThemeContext();

  return (
    <ToastContainer
      position="top-center"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnFocusLoss
      draggable
      pauseOnHover
      transition={Bounce}
      theme={theme === "dark" ? "dark" : "light"} // ✅ theme sync
    />
  );
};

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <App />
      <ToastWrapper />
    </ThemeProvider>
  </BrowserRouter>
);
