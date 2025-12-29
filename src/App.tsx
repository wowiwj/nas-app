import { useEffect, useState } from 'react';
import { Desktop } from './components/Desktop/Desktop';
import { Taskbar } from './components/Taskbar/Taskbar';
import { MenuBar } from './components/MenuBar/MenuBar';
import { Launchpad } from './components/Launchpad/Launchpad';
import { Window } from './components/Window/Window';
import { AppStore } from './components/AppStore/AppStore';
import { FileManager } from './apps/FileManager/FileManager';
import { Settings } from './apps/Settings/Settings';
import { useSystemStore } from './stores/systemStore';
import type { App as AppType } from './types';

function App() {
  const { windows, loadAppsFromRepository, installApp } = useSystemStore();
  const [isLaunchpadOpen, setIsLaunchpadOpen] = useState(false);

  useEffect(() => {
    // 初始化应用仓库
    const repositoryApps: AppType[] = [
      {
        id: 'file-manager',
        name: '文件管理器',
        icon: '📁',
        version: '1.0.0',
        description: '管理您的文件和文件夹',
        installed: false,
        category: 'utilities',
        component: FileManager,
      },
      {
        id: 'app-store',
        name: '应用商店',
        icon: '🏪',
        version: '1.0.0',
        description: '浏览和安装应用',
        installed: false,
        category: 'utilities',
        component: AppStore,
      },
      {
        id: 'settings',
        name: '设置',
        icon: '⚙️',
        version: '1.0.0',
        description: '系统设置和配置',
        installed: false,
        category: 'utilities',
        component: Settings,
      },
      {
        id: 'media-player',
        name: '媒体播放器',
        icon: '🎬',
        version: '1.0.0',
        description: '播放视频和音乐',
        installed: false,
        category: 'media',
      },
      {
        id: 'photo-viewer',
        name: '照片查看器',
        icon: '🖼️',
        version: '1.0.0',
        description: '查看和管理照片',
        installed: false,
        category: 'media',
      },
      {
        id: 'text-editor',
        name: '文本编辑器',
        icon: '📝',
        version: '1.0.0',
        description: '编辑文本文件',
        installed: false,
        category: 'productivity',
      },
      {
        id: 'terminal',
        name: '终端',
        icon: '💻',
        version: '1.0.0',
        description: '命令行终端',
        installed: false,
        category: 'development',
      },
      {
        id: 'docker',
        name: 'Docker',
        icon: '🐳',
        version: '1.0.0',
        description: '容器管理',
        installed: false,
        category: 'development',
      },
    ];

    loadAppsFromRepository(repositoryApps);

    // 预装一些核心应用
    const coreApps = repositoryApps.filter(app =>
      ['file-manager', 'app-store', 'settings'].includes(app.id)
    );
    coreApps.forEach(app => installApp(app));
  }, [loadAppsFromRepository, installApp]);

  const getAppComponent = (appId: string) => {
    switch (appId) {
      case 'file-manager':
        return FileManager;
      case 'app-store':
        return AppStore;
      case 'settings':
        return Settings;
      default:
        return () => (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <p className="text-6xl mb-4">🚧</p>
              <p className="text-gray-600">应用开发中...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full overflow-hidden">
      <MenuBar />
      <Desktop />
      {windows.map(window => {
        const AppComponent = getAppComponent(window.appId);
        return (
          <Window key={window.id} window={window}>
            <AppComponent />
          </Window>
        );
      })}
      <Taskbar onLaunchpadOpen={() => setIsLaunchpadOpen(true)} />
      <Launchpad isOpen={isLaunchpadOpen} onClose={() => setIsLaunchpadOpen(false)} />
    </div>
  );
}

export default App;
