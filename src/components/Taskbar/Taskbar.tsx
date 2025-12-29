import { useSystemStore } from '../../stores/systemStore';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Grid3x3 } from 'lucide-react';

interface TaskbarProps {
  onLaunchpadOpen: () => void;
}

export const Taskbar: React.FC<TaskbarProps> = ({ onLaunchpadOpen }) => {
  const { windows, focusWindow, isTaskbarVisible, setTaskbarVisible } = useSystemStore();

  return (
    <>
      <AnimatePresence>
        {isTaskbarVisible && (
          <motion.div
            initial={{ x: -64 }}
            animate={{ x: 0 }}
            exit={{ x: -64 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 top-0 bottom-0 w-16 bg-white/10 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] flex flex-col items-center py-4 gap-2 z-[9999]"
          >
            <button
              onClick={onLaunchpadOpen}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors mb-2 shadow-lg"
            >
              <Grid3x3 size={24} className="text-white/90" />
            </button>

            <div className="flex flex-col items-center gap-2 flex-1">
              {windows.filter(w => !w.minimized).map(window => (
                <motion.button
                  key={window.id}
                  onClick={() => focusWindow(window.id)}
                  className="w-12 h-12 rounded-xl transition-colors flex items-center justify-center hover:bg-white/20"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-3xl">{window.icon}</span>
                </motion.button>
              ))}
            </div>

            <button
              onClick={() => setTaskbarVisible(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors mt-2"
            >
              <ChevronLeft size={16} className="text-white/80" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {!isTaskbarVisible && (
        <motion.button
          initial={{ x: -40 }}
          animate={{ x: 0 }}
          className="fixed left-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-white/10 backdrop-blur-xl rounded-r-xl shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex items-center justify-center z-[9999] hover:bg-white/20 transition-colors"
          onClick={() => setTaskbarVisible(true)}
        >
          <ChevronRight size={16} className="text-white/80" />
        </motion.button>
      )}
    </>
  );
};
