import {
  Home,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronDown,
  Table,
  CornerDownRight,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from './Footer';
import { api } from '../api/fetchApi';
import { useSetting } from '../hooks/useSetting/useSetting';

const ROUTES = { dashboard: '/dashboard' };
const useTheme = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  return { isDarkMode, toggleTheme };
};

const role = localStorage.getItem('user');


// 1. UPDATE STRUKTUR MENU dengan Child
const menuItems = [
  { icon: Home, label: 'Dashboard', path: ROUTES.dashboard },
  {
    icon: Table,
    label: 'Nasabah',
    path: '/nasabah',
    children: [
      { label: 'Table', path: '/nasabah/table' },
      { label: 'Predict Data', path: '/nasabah/predict-data' }]
  },
  { icon: Settings, label: 'Settings', path: '/Settings' },
];

const filteredMenuItems = menuItems.map((item) => {
  if (item.label === "Nasabah") {
    const filteredChildren = item.children.filter((child) => {
      if (child.label === "Predict Data") {
        return role === "admin"; 
      }
      return true;
    });

    return { ...item, children: filteredChildren };
  }
  return item;
});

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const { profileData } = useSetting();

  

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  // 2. STATE UNTUK SUBMENU: Atur terbuka jika path saat ini dimulai dengan /nasabah
  const [openNasabahSubmenu, setOpenNasabahSubmenu] = useState(
    location.pathname.startsWith('/nasabah')
  );

  const userName = 'Super Admin';
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Efek untuk menangani perubahan ukuran layar
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true); // Selalu buka sidebar di desktop
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = async () => {
  try {
    await api.post("/auth/logout");

    // Bersihkan localStorage
    localStorage.removeItem("user");
    localStorage.removeItem("fullname");
    
    // Redirect ke halaman login
    navigate("/login");
  } catch (error) {
    console.error("Failed to logout:", error);
    alert("Gagal logout, coba beberapa saat lagi");
  }
};

  // 3. UPDATE LOGIC isActive: Cek apakah path saat ini atau salah satu child path aktif
  const isActive = (path) => {
    // Menggunakan startsWith untuk memastikan parent aktif ketika child path aktif
    return location.pathname.startsWith(path);
  };

  const handleParentClick = (item) => {
    if (item.children) {
      setOpenNasabahSubmenu(!openNasabahSubmenu);
    } else {
      navigate(item.path);
      if (isMobile) {
        setIsSidebarOpen(false);
      }
    }
  };

  // Helper function for child item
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
          if (isMobile) {
            setIsSidebarOpen(false);
          }
        }}
        // Indentasi dan styling child
        className={`w-[90%] flex items-center gap-3 py-2 pl-6 pr-4 mb-1 mx-4 rounded-lg transition-all duration-200 ${
          active
            ? isDarkMode
              ? 'bg-blue-700 text-white shadow-md'
              : 'bg-blue-500 text-white shadow-md'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
        title={!isSidebarOpen ? child.label : ''}
      >
        {/* Icon panah penanda child */}
        <CornerDownRight className={`w-3 h-3 flex-shrink-0 ${active ? 'text-white' : 'text-gray-400 dark:text-gray-500'}`} />
        {isSidebarOpen && <span className="text-sm font-medium">{child.label}</span>}
      </motion.button>
    );
  };

  const getInitials = (name) => {
    const words = name.trim().split(' ').filter(Boolean); // hapus spasi kosong
    if (words.length === 0) return '';
    if (words.length === 1) return words[0][0].toUpperCase();
    // ambil maksimal 2 kata
    const firstTwoWords = words.slice(0, 2);
    return firstTwoWords.map(w => w[0].toUpperCase()).join('');
  };


  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-gray-50 dark:bg-[#121526] transition-colors duration-200">
        <div
          id="sidebar"
          className={`${
            isMobile
              ? `fixed z-40 h-full top-0 left-0 transition-all duration-300 ${
                  isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
                }`
              : `fixed left-0 top-0 h-full z-30 transition-all duration-300 ${
                  isSidebarOpen ? 'w-64' : 'w-20'
                }`
          } bg-white dark:bg-[#161b2e] shadow-lg flex flex-col`}
        >
          {/* Header/Logo */}
          <div className="flex items-center justify-center h-20 border-b border-gray-200 dark:border-gray-700 px-4 flex-shrink-0">
            <img
              src="/assets/LogoSDTS.png"
              alt="Logo"
              className={`transition-all duration-300 object-contain ${
                isSidebarOpen ? 'h-10 w-auto' : 'h-10 w-10'
              }`}
            />
          </div>

          {/* Navigasi Utama */}
          <nav className="flex-1 py-4 px-3 overflow-y-auto">
            {filteredMenuItems.map((item, index) => {
              const Icon = item.icon;
              const hasChildren = !!item.children;
              const active = isActive(item.path);
              const isNasabah = item.label === 'Nasabah';

              // 🔹 KOMPONEN ICON dengan animasi aktif
              const AnimatedIcon = (
                <motion.div
                  initial={{ scale: 1, rotate: 0 }}
                  animate={
                    active
                      ? {
                          scale: [1, 1.15, 1],
                          rotate: [0, 5, -5, 0],
                          transition: {
                            duration: 1.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          },
                        }
                      : {}
                  }
                  className="flex items-center justify-center"
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                </motion.div>
              );

              // 🔹 Container Menu Item (Wrapper untuk Parent & Children)
              return (
                <div key={index} className="mb-2">
                  {/* Parent Button */}
                  {isNasabah ? (
                    // Spesial style untuk 'Nasabah' (Event Monitoring)
                    <motion.div
                      className="relative mb-2 rounded-xl p-[2px] overflow-hidden shadow-lg"
                      animate={{
                        backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'], // animasi bergerak diagonal
                      }}
                      transition={{
                        duration: 10,
                        ease: 'linear',
                        repeat: Infinity,
                      }}
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 50% 50%, #ff6a00, #ee0979, #8a2be2, #00bfff, #00ff6a)',
                        backgroundSize: '300% 300%',
                        backgroundRepeat: 'no-repeat',
                      }}
                    >
                      <motion.button
                        whileHover={{
                          boxShadow: '0 0 15px rgba(255,255,255,0.2)',
                        }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleParentClick(item)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                          active
                            ? isDarkMode
                              ? 'bg-[#1e1e1e] text-gray-200 hover:bg-[#2a2a2a]'
                              : 'bg-white text-gray-900 hover:bg-gray-100'
                            : isDarkMode
                            ? 'bg-gray-900 text-gray-400 hover:bg-gray-800'
                            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                        }`}
                        title={!isSidebarOpen ? item.label : ''}
                      >
                        <div className="flex items-center gap-3">
                            {AnimatedIcon}
                            {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                        </div>
                        {isSidebarOpen && hasChildren && (
                            <ChevronDown
                                className={`w-4 h-4 transition-transform ${openNasabahSubmenu ? 'rotate-180' : 'rotate-0'}`}
                            />
                        )}
                      </motion.button>
                    </motion.div>
                  ) : (
                    // Menu biasa (non-Nasabah)
                    <button
                      onClick={() => handleParentClick(item)}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        active
                          ? isDarkMode
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'bg-blue-500 text-white shadow-md'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                      title={!isSidebarOpen ? item.label : ''}
                    >
                      <div className="flex items-center gap-3">
                          {AnimatedIcon}
                          {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                      </div>
                      {isSidebarOpen && hasChildren && (
                            <ChevronDown
                                className={`w-4 h-4 transition-transform ${openNasabahSubmenu ? 'rotate-180' : 'rotate-0'}`}
                            />
                        )}
                    </button>
                  )}

                  {/* 4. Render Child Items (Submenu) */}
                  {hasChildren && openNasabahSubmenu && isSidebarOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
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

          {/* Footer/User Profile & Logout */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 flex-shrink-0">
            <div
              className={`flex items-center mb-4 ${
                isSidebarOpen ? 'gap-3' : 'justify-center'
              }`}
            >
              <div className="w-10 h-10 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-sm font-bold text-white">{getInitials(localStorage.getItem("fullname") || "")}</span>
              </div>
              {isSidebarOpen && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white truncate">
                    {profileData?.fullname}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {localStorage.getItem("user")}
                  </p>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-1 bg-gradient-to-r from-[#36c9e1] to-[#089df3] text-white rounded-full transition-all duration-200 hover:shadow-lg cursor-pointer"
              title={!isSidebarOpen ? 'Logout' : ''}
            >
              <LogOut className="w-4 h-4" />
              {isSidebarOpen && <span className="text-xs font-medium">Logout</span>}
            </button>
          </div>
          
          {/* Tombol Toggle Sidebar */}
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="absolute -right-4 sm:-right-3 top-24 w-6 h-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors z-40"
            >
              <ChevronLeft
                className={`w-4 h-4 text-gray-600 dark:text-gray-300 transition-transform ${
                  !isSidebarOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}
        </div>
        
        {/* Overlay Mobile */}
        {isMobile && isSidebarOpen && (
          <div
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300"
          />
        )}

        {/* Konten Utama */}
        <div
          className={`transition-all duration-300 min-h-screen pb-16 ${
            !isMobile ? (isSidebarOpen ? 'ml-64' : 'ml-20') : 'ml-0'
          }`}
        >
          {/* Header Anda akan diletakkan di sini */}
          <main className="pt-8 pb-20">
            <div className="p-6 min-h-[calc(100vh-10rem)]">{children}</div>
          </main>
        </div>
        
        {/* Footer (di luar main content) */}
        <div className={`transition-all duration-300 ${!isMobile ? (isSidebarOpen ? 'ml-64' : 'ml-20') : 'ml-0'}`}>
          <Footer isSidebarOpen={isSidebarOpen} />
        </div>
      </div>
    </div>
  );
}