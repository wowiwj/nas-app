import { useSystemStore } from '../../stores/systemStore';
import { motion } from 'framer-motion';

export const Desktop = () => {
  const { installedApps, openWindow, isTaskbarVisible } = useSystemStore();

  return (
    <div className={`w-full h-full bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 p-8 relative overflow-hidden transition-all duration-300 ${isTaskbarVisible ? 'pl-20' : 'pl-8'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.1),rgba(255,255,255,0))]" />
      <div className="relative flex flex-col gap-4">
        {installedApps.map((app, index) => (
          <motion.div
            key={app.id}
            className="flex flex-col items-center gap-1 cursor-pointer group w-20"
            onClick={() => openWindow(app)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-16 h-16 flex items-center justify-center text-5xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
              {app.icon}
            </div>
            <span className="text-white text-xs font-medium text-center drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] leading-tight px-1 py-0.5 rounded bg-black/20 backdrop-blur-sm">
              {app.name}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
