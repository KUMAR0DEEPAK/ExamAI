import React, { useEffect } from "react";
import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser } from "./services/api.js";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import History from "./pages/History.jsx";
import Notes from "./pages/Notes.jsx";
import Pricing from "./pages/Pricing.jsx";
import Footer from "./component/Footer.jsx";
import ThemeToggle from "./component/ThemeToggle.jsx";
import { Toaster } from "sonner";
import axios from "axios";

axios.defaults.withCredentials = true;

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    getCurrentUser(dispatch);
  }, [dispatch]);

  const { userData } = useSelector((state) => state.user);
  return (
  <BrowserRouter>
    <Toaster position="top-right" richColors closeButton expand={false} />
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300 selection:bg-indigo-500 selection:text-white">

      {/* Main Content */}
      <div className="grow">
        <Routes>
          <Route
            path="/"
            element={userData ? <Home /> : <Navigate to="/auth" replace />}
          />
          <Route
            path="/auth"
            element={userData ? <Navigate to="/" replace /> : <Auth />}
          />
          <Route path="/history" element={<History />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </div>

      {/* Footer */}
      <Footer />

      {/* Theme Toggle */}
      <ThemeToggle />
    </div>
  </BrowserRouter>
  );
}

export default App;
