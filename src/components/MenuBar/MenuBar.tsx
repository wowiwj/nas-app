import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut } from 'lucide-react';

export const MenuBar = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    // TODO: Implement logout logic
    console.log('Logout clicked');
    setIsMenuOpen(false);
  };

  return (
    <div className="fixed top-0 right-0 h-8 bg-white/10 backdrop-blur-xl shadow-[0_4px_16px_rgba(0,0,0,0.2)] z-[10000] flex items-center px-4 gap-4">
      <div className="text-white/90 text-sm font-medium">
        {currentTime.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </div>

      <div className="relative">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-1 hover:bg-white/20 rounded transition-colors"
        >
          <User size={16} className="text-white/90" />
        </button>

        <AnimatePresence>
          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-[-1]"
                onClick={() => setIsMenuOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-48 bg-white/95 backdrop-blur-xl rounded-lg shadow-[0_8px_24px_rgba(0,0,0,0.3)] border border-gray-200/50 overflow-hidden"
              >
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100/80 transition-colors flex items-center gap-2"
                >
                  <LogOut size={16} />
                  <span>登出</span>
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
