import { create } from 'zustand';
import type { Window, App } from '../types';

interface SystemStore {
  windows: Window[];
  apps: App[];
  installedApps: App[];
  nextZIndex: number;
  isTaskbarVisible: boolean;

  openWindow: (app: App) => void;
  closeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  updateWindowPosition: (windowId: string, x: number, y: number) => void;
  updateWindowSize: (windowId: string, width: number, height: number) => void;
  setTaskbarVisible: (visible: boolean) => void;

  installApp: (app: App) => void;
  uninstallApp: (appId: string) => void;
  loadAppsFromRepository: (apps: App[]) => void;
}

export const useSystemStore = create<SystemStore>((set, get) => ({
  windows: [],
  apps: [],
  installedApps: [],
  nextZIndex: 1000,
  isTaskbarVisible: true,

  openWindow: (app: App) => {
    const existingWindow = get().windows.find(w => w.appId === app.id && !w.minimized);

    if (existingWindow) {
      get().focusWindow(existingWindow.id);
      return;
    }

    const newWindow: Window = {
      id: `window-${Date.now()}`,
      appId: app.id,
      title: app.name,
      icon: app.icon,
      x: 200 + (get().windows.length * 30),
      y: 80 + (get().windows.length * 30),
      width: 800,
      height: 600,
      minimized: false,
      maximized: false,
      focused: true,
      zIndex: get().nextZIndex,
    };

    set(state => ({
      windows: state.windows.map(w => ({ ...w, focused: false })).concat(newWindow),
      nextZIndex: state.nextZIndex + 1,
    }));
  },

  closeWindow: (windowId: string) => {
    set(state => ({
      windows: state.windows.filter(w => w.id !== windowId),
    }));
  },

  focusWindow: (windowId: string) => {
    set(state => ({
      windows: state.windows.map(w => ({
        ...w,
        focused: w.id === windowId,
        zIndex: w.id === windowId ? state.nextZIndex : w.zIndex,
        minimized: w.id === windowId ? false : w.minimized,
      })),
      nextZIndex: state.nextZIndex + 1,
    }));
  },

  minimizeWindow: (windowId: string) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, minimized: !w.minimized } : w
      ),
    }));
  },

  maximizeWindow: (windowId: string) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, maximized: !w.maximized } : w
      ),
    }));
  },

  updateWindowPosition: (windowId: string, x: number, y: number) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, x, y } : w
      ),
    }));
  },

  updateWindowSize: (windowId: string, width: number, height: number) => {
    set(state => ({
      windows: state.windows.map(w =>
        w.id === windowId ? { ...w, width, height } : w
      ),
    }));
  },

  installApp: (app: App) => {
    set(state => {
      if (state.installedApps.some(a => a.id === app.id)) {
        return state;
      }
      return {
        installedApps: [...state.installedApps, { ...app, installed: true }],
      };
    });
  },

  uninstallApp: (appId: string) => {
    set(state => ({
      installedApps: state.installedApps.filter(app => app.id !== appId),
      windows: state.windows.filter(w => w.appId !== appId),
    }));
  },

  loadAppsFromRepository: (apps: App[]) => {
    set({ apps });
  },

  setTaskbarVisible: (visible: boolean) => {
    set({ isTaskbarVisible: visible });
  },
}));
