import { useState, useEffect } from 'react';

export default function Footer({ isSidebarOpen }) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    // Fungsi cek apakah tampilan sedang mobile
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();

    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <footer
      className="fixed bottom-0 right-0 bg-white dark:bg-[#161b2e] border-t border-gray-200 dark:border-gray-700 py-4 shadow-lg z-10 transition-all duration-300"
      style={{
        left: isMobile ? '0' : isSidebarOpen ? '16rem' : '0',
      }}
    >
      <div className="text-center px-2">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Copyright &copy; 2025{' '}
          <span className="font-semibold text-gray-800 dark:text-white">
            Capstone Project Asah
          </span>
        </p>
      </div>
    </footer>
  );
}
