import { useState } from 'react';
import { Monitor, Palette, Bell, Shield, Info } from 'lucide-react';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('display');

  const tabs = [
    { id: 'display', name: '显示', icon: Monitor },
    { id: 'theme', name: '主题', icon: Palette },
    { id: 'notifications', name: '通知', icon: Bell },
    { id: 'security', name: '安全', icon: Shield },
    { id: 'about', name: '关于', icon: Info },
  ];

  return (
    <div className="h-full flex bg-gradient-to-b from-gray-50/50 to-white/50 backdrop-blur-sm">
      <div className="w-56 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 p-4">
        <div className="space-y-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500/90 text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-100/80'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-medium">{tab.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 p-8 overflow-auto">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-6">
          {activeTab === 'display' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-900">显示设置</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    分辨率
                  </label>
                  <select className="w-full px-4 py-2 bg-white/80 border border-gray-200/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 shadow-sm transition-all">
                    <option>1920 x 1080</option>
                    <option>2560 x 1440</option>
                    <option>3840 x 2160</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    缩放
                  </label>
                  <input
                    type="range"
                    min="75"
                    max="150"
                    defaultValue="100"
                    className="w-full accent-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-900">主题设置</h2>
              <div className="grid grid-cols-3 gap-4">
                {['浅色', '深色', '自动'].map(theme => (
                  <div
                    key={theme}
                    className="p-6 bg-white/80 border border-gray-200/50 rounded-lg hover:border-blue-400/50 hover:shadow-sm cursor-pointer transition-all active:scale-95"
                  >
                    <div className="text-center font-medium text-gray-900">{theme}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-900">关于系统</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">系统名称</p>
                  <p className="text-lg font-medium text-gray-900">NAS Management System</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">版本</p>
                  <p className="text-lg font-medium text-gray-900">1.0.0</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">构建日期</p>
                  <p className="text-lg font-medium text-gray-900">2024-01-15</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
