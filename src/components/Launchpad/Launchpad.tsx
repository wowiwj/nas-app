import { useState, useEffect } from 'react';
import { useSystemStore } from '../../stores/systemStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

interface LaunchpadProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Launchpad: React.FC<LaunchpadProps> = ({ isOpen, onClose }) => {
  const { installedApps, openWindow } = useSystemStore();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  const filteredApps = installedApps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAppClick = (app: any) => {
    openWindow(app);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-2xl z-[10000] flex flex-col"
          onClick={onClose}
        >
          <div className="w-full h-full flex flex-col gap-8 overflow-auto">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="w-full flex justify-center pt-12"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={20} />
                <input
                  type="text"
                  placeholder="搜索应用..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/15 backdrop-blur-xl rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 border border-white/30 shadow-lg"
                  autoFocus
                />
              </div>
            </motion.div>

            <div className="px-20">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3, type: 'spring' }}
                className="grid grid-cols-6 gap-8 w-full"
                onClick={(e) => e.stopPropagation()}
              >
              {filteredApps.map((app, index) => (
                <motion.div
                  key={app.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.03, type: 'spring' }}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                  onClick={() => handleAppClick(app)}
                >
                  <motion.div
                    className="w-20 h-20 flex items-center justify-center text-6xl drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {app.icon}
                  </motion.div>
                  <span className="text-white text-sm font-medium text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {app.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {filteredApps.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white text-lg text-center"
              >
                未找到应用
              </motion.div>
            )}
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-8 right-8 p-2 hover:bg-white/15 rounded-full transition-colors backdrop-blur-sm"
          >
            <X size={32} className="text-white drop-shadow-lg" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
