import { useState } from 'react';
import { useSystemStore } from '../../stores/systemStore';
import { Download, Trash2, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const AppStore = () => {
  const { apps, installedApps, installApp, uninstallApp } = useSystemStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'productivity', 'media', 'utilities', 'development'];

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const isInstalled = (appId: string) => {
    return installedApps.some(app => app.id === appId);
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-50/50 to-white/50 backdrop-blur-sm">
      <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 p-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="搜索应用..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 shadow-sm transition-all"
            />
          </div>
        </div>
        <div className="flex gap-2 bg-gray-100/80 backdrop-blur-sm p-1 rounded-lg">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-1 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {category === 'all' ? '全部' : category}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="grid grid-cols-3 gap-6">
          {filteredApps.map((app, index) => (
            <motion.div
              key={app.id}
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6 hover:shadow-md hover:border-gray-300/50 transition-all"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, delay: index * 0.02 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl drop-shadow-sm">{app.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1 text-gray-900">{app.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">v{app.version}</p>
                  <p className="text-sm text-gray-600 mb-4">{app.description}</p>
                  {isInstalled(app.id) ? (
                    <button
                      onClick={() => uninstallApp(app.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-500/90 text-white rounded-lg hover:bg-red-600 transition-all shadow-sm hover:shadow active:scale-95"
                    >
                      <Trash2 size={16} />
                      卸载
                    </button>
                  ) : (
                    <button
                      onClick={() => installApp(app)}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all shadow-sm hover:shadow active:scale-95"
                    >
                      <Download size={16} />
                      安装
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
