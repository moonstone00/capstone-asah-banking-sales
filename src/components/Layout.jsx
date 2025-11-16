import { Home, Settings, LogOut, ChevronLeft, Table } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ROUTES } from '../routes/ConstantRoute';
import Header from './Header';
import Footer from './Footer';
import { useTheme } from '../context/ThemeContext';

const menuItems = [
  { icon: Home, label: 'Dashboard', path: ROUTES.dashboard },
  { icon: Table, label: 'Nasabah', path: '/nasabah' },
  { icon: Settings, label: 'Settings', path: '/Settings' },
];

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const userName = 'Super Admin';
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // function logout
  const handleLogout = () => {};

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className={`min-h-screen`}>
      <div className="min-h-screen bg-gray-50 dark:bg-[#121526] transition-colors duration-200">
        <div
          id="sidebar"
          className={`${
            isMobile
              ? `fixed  z-40 h-full top-0 left-0 transition-all duration-300 ${
                  isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
                }`
              : `fixed left-0 top-0 h-full z-30 transition-all duration-300 ${
                  isSidebarOpen ? 'w-64' : 'w-20'
                }`
          } bg-white dark:bg-[#161b2e] shadow-lg`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-center h-20 border-b border-gray-200 dark:border-gray-700 px-4">
              <img
                src="/logo.png"
                alt="Logo"
                className={`transition-all duration-300 object-contain ${
                  isSidebarOpen ? 'h-12 w-auto' : 'h-10 w-10'
                }`}
              />
            </div>

            <nav className="flex-1  py-4 px-3">
              {menuItems.map((item, index) => {
                const Icon = item.icon;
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
                    <Icon
                    //   className={`w-5 h-5 flex-shrink-0 ${
                    //     active
                    //       ? isDarkMode
                    //         ? 'text-white'
                    //         : isNasabah
                    //           ? 'text-black'
                    //           : 'text-white'
                    //       : 'text-gray-500 dark:text-gray-300'
                    //   }`}
                    />
                  </motion.div>
                );

                // 🔹 Spesial untuk Event Monitoring
                if (isNasabah) {
                  const radialGradientColors = 'radial-gradient(circle at 50% 50%, #ff6a00, #ee0979, #8a2be2, #00bfff, #00ff6a)';

                  return (
                    <motion.div
                      key={index}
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
                        backgroundImage: radialGradientColors,
                        backgroundSize: '300% 300%',
                        backgroundRepeat: 'no-repeat',
                      }}
                    >
                      <motion.button
                        whileHover={{
                          boxShadow: '0 0 15px rgba(255,255,255,0.2)',
                        }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate(item.path)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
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
                        {AnimatedIcon}
                        {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                      </motion.button>
                    </motion.div>
                  );
                }

                // 🔹 Menu biasa
                return (
                  <button
                    key={index}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-4 py-3 mb-2 rounded-lg transition-all duration-200 ${
                      active
                        ? isDarkMode
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-blue-500 text-white shadow-md'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    title={!isSidebarOpen ? item.label : ''}
                  >
                    {AnimatedIcon}
                    {isSidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                  </button>
                );
              })}
            </nav>

            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              <div
                className={`flex items-center mb-4 ${isSidebarOpen ? 'gap-3' : 'justify-center'}`}
              >
                <div className="w-10 h-10 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                  {/* <span className="text-sm font-bold text-white">{getInitials(userName)}</span> */}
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
                title={!isSidebarOpen ? 'Logout' : ''}
              >
                <LogOut className="w-4 h-4" />
                {isSidebarOpen && <span className="text-xs font-medium">Logout</span>}
              </button>
            </div>
          </div>

          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="absolute -right-4 sm:-right-3 top-24 w-6 h-6 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
            >
              <ChevronLeft
                className={`w-4 h-4 text-gray-600 dark:text-gray-300 transition-transform ${
                  !isSidebarOpen ? 'rotate-180' : ''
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
          className={`transition-all duration-300 ${
            !isMobile ? (isSidebarOpen ? 'ml-68' : 'ml-20') : 'ml-0'
          }`}
        >
          {/* <Header
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={toggleSidebar}
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
          /> */}
          <main className="pt-8 pb-20">
            <div className="p-6 min-h-[calc(100vh-10rem)]">{children}</div>
          </main>
          <div className={`transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
            <Footer isSidebarOpen={isSidebarOpen} />
          </div>
        </div>
      </div>
    </div>
  );
}
