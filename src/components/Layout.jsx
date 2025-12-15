// src/components/Layout.jsx
import {
  Home,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronDown,
  Table,
  CornerDownRight,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "./Footer";
import { api } from "../api/fetchApi"; // axios instance


const ROUTES = { dashboard: "/dashboard" };
const useTheme = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  return { isDarkMode, toggleTheme };
};

const role = localStorage.getItem("user");

const menuItems = [
  { icon: Home, label: "Dashboard", path: ROUTES.dashboard },
  {
    icon: Table,
    label: "Nasabah",
    path: "/nasabah",
    children: [
      { label: "Table", path: "/nasabah/table" },
      role === "admin"
        ? { label: "Predict Data", path: "/nasabah/predict-data" }
        : null,
    ].filter(Boolean),
  },
  { icon: Settings, label: "Settings", path: "/settings" }, // lowercase path consistent
];

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [openNasabahSubmenu, setOpenNasabahSubmenu] = useState(
    location.pathname.startsWith("/nasabah")
  );

  // --- NEW: userName state akan diisi dari API /auth/me
  const [userName, setUserName] = useState("Super Admin");

  // fetch user profile (me) dari backend
  const fetchMe = async () => {
    try {
      const res = await api.get("/auth/me", { withCredentials: true });
      // adapt sesuai bentuk response backend:
      // jika backend mengembalikan { user: {...} } gunakan res.data.user
      const payload = res?.data;
      const user = payload?.user ?? payload;
      // prioritas: name field, lalu fullname, lalu nip
      const nameValue =
        user?.name || user?.fullname || user?.fullName || user?.nip;
      if (nameValue) setUserName(nameValue);
    } catch (err) {
      // jika error (401 atau lain) kita bisa tetap gunakan default
      console.warn(
        "Failed to fetch /auth/me:",
        err?.response?.data || err.message
      );
      // optional: setUserName('Guest')
    }
  };

  useEffect(() => {
    // panggil sekali saat mount untuk menampilkan username
    fetchMe();

    // juga listen custom event profileUpdated supaya layout refresh nama saat user update profile
    const onProfileUpdated = () => {
      fetchMe();
    };
    window.addEventListener("profileUpdated", onProfileUpdated);

    // handle resize
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("profileUpdated", onProfileUpdated);
      window.removeEventListener("resize", handleResize);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
      localStorage.removeItem("user");
      navigate("/login");
    } catch (error) {
      console.error("Failed to logout:", error);
      alert("Gagal logout, coba beberapa saat lagi");
    }
  };

  const isActive = (path) => location.pathname.startsWith(path);

  const handleParentClick = (item) => {
    if (item.children) {
      setOpenNasabahSubmenu(!openNasabahSubmenu);
    } else {
      navigate(item.path);
      if (isMobile) setIsSidebarOpen(false);
    }
  };

  const renderChildItem = (child) => {
    const active = isActive(child.path);

    return (
      <motion.button
        key={child.path}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.15 }}
        onClick={() => {
          navigate(child.path);
          if (isMobile) setIsSidebarOpen(false);
        }}
        className={`w-[90%] flex items-center gap-3 py-2 pl-6 pr-4 mb-1 mx-4 rounded-lg transition-all duration-200 ${
          active
            ? isDarkMode
              ? "bg-blue-700 text-white shadow-md"
              : "bg-blue-500 text-white shadow-md"
            : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
        }`}
        title={!isSidebarOpen ? child.label : ""}
      >
        <CornerDownRight
          className={`w-3 h-3 flex-shrink-0 ${
            active ? "text-white" : "text-gray-400 dark:text-gray-500"
          }`}
        />
        {isSidebarOpen && (
          <span className="text-sm font-medium">{child.label}</span>
        )}
      </motion.button>
    );
  };

  const getInitials = (name) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((n) => n[0] || "")
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? "dark" : ""}`}>
      <div className="bg-main min-h-screen text-main transition-colors">
        <div
          id="sidebar"
          className={`${
            isMobile
              ? `fixed z-40 h-full top-0 left-0 transition-all duration-300 ${
                  isSidebarOpen
                    ? "translate-x-0 w-64"
                    : "-translate-x-full w-64"
                }`
              : `fixed left-0 top-0 h-full z-30 transition-all duration-300 ${
                  isSidebarOpen ? "w-64" : "w-20"
                }`
          } bg-white dark:bg-[#161b2e] shadow-lg flex flex-col`}
        >
          <div className="flex items-center justify-center h-20 border-b border-gray-200 dark:border-gray-700 px-4 flex-shrink-0">
            <img
              src="..\src\img\SDTSLogo.png"
              alt="Logo"
              className={`transition-all duration-300 object-contain ${
                isSidebarOpen ? "h-40 w-auto" : "h-14 w-14"
              }`}
            />
          </div>

          <nav className="flex-1 py-4 px-3 overflow-y-auto">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const hasChildren = !!item.children;
              const active = isActive(item.path);
              const isNasabah = item.label === "Nasabah";

              const AnimatedIcon = (
                <motion.div
                  initial={{ scale: 1, rotate: 0 }}
                  className="flex items-center justify-center"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                </motion.div>
              );

              return (
                <div key={index} className="mb-2">
                  {isNasabah ? (
                    // Gunakan same style as normal menu items so color matches Dashboard/Settings
                    <button
                      onClick={() => handleParentClick(item)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        active
                          ? isDarkMode
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-blue-500 text-white shadow-md"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      }`}
                      title={!isSidebarOpen ? item.label : ""}
                    >
                      <div className="flex items-center gap-3">
                        {AnimatedIcon}
                        {isSidebarOpen && (
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        )}
                      </div>
                      {isSidebarOpen && hasChildren && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            openNasabahSubmenu ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() => handleParentClick(item)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        active
                          ? isDarkMode
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-blue-500 text-white shadow-md"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                      }`}
                      title={!isSidebarOpen ? item.label : ""}
                    >
                      <div className="flex items-center gap-3">
                        {AnimatedIcon}
                        {isSidebarOpen && (
                          <span className="text-sm font-medium">
                            {item.label}
                          </span>
                        )}
                      </div>
                      {isSidebarOpen && hasChildren && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            openNasabahSubmenu ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      )}
                    </button>
                  )}

                  {hasChildren && openNasabahSubmenu && isSidebarOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-1"
                    >
                      {item.children.map(renderChildItem)}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex-shrink-0">
            <div
              className={`flex items-center mb-4 ${
                isSidebarOpen ? "gap-3" : "justify-center"
              }`}
            >
              <div className="w-10 h-10 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-sm font-bold text-white">
                  {getInitials(userName)}
                </span>
              </div>
              {isSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">
                    {userName}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    Administrator
                  </p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-1 bg-gradient-to-r from-[#d70eff] to-[#950ee4] text-white rounded-full transition-all duration-200 hover:shadow-lg cursor-pointer"
              title={!isSidebarOpen ? "Logout" : ""}
            >
              <LogOut className="w-4 h-4" />
              {isSidebarOpen && (
                <span className="text-xs font-medium">Logout</span>
              )}
            </button>
          </div>

          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="absolute -right-4 sm:-right-3 top-24 w-6 h-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors z-40"
            >
              <ChevronLeft
                className={`w-4 h-4 text-gray-600 dark:text-gray-300 transition-transform ${
                  !isSidebarOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>

        {isMobile && isSidebarOpen && (
          <div
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          />
        )}

        <div
          className={`transition-all duration-300 min-h-screen pb-16 ${
            !isMobile ? (isSidebarOpen ? "ml-64" : "ml-20") : "ml-0"
          }`}
        >
          <main className="pt-8 pb-20">
            <div className="p-6 min-h-[calc(100vh-10rem)]">{children}</div>
          </main>
        </div>

        <div
          className={`transition-all duration-300 ${
            !isMobile ? (isSidebarOpen ? "ml-64" : "ml-20") : "ml-0"
          }`}
        >
          <Footer isSidebarOpen={isSidebarOpen} />
        </div>
      </div>
    </div>
  );
}
