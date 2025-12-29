export interface App {
  id: string;
  name: string;
  icon: string;
  component?: any;
  url?: string;
  version: string;
  description: string;
  installed: boolean;
  category: string;
}

export interface Window {
  id: string;
  appId: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  focused: boolean;
  zIndex: number;
}

export interface AppRepository {
  id: string;
  name: string;
  url: string;
  apps: App[];
}
