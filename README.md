# NAS 管理系统

一个基于 React 的现代化 NAS 管理系统，提供操作系统级别的用户体验。

## 特性

### 🖥️ 操作系统级体验
- **桌面环境**：类似 Windows/macOS 的桌面界面
- **窗口管理**：支持拖拽、最小化、最大化、关闭窗口
- **任务栏**：显示运行中的应用和系统时间
- **多窗口支持**：同时运行多个应用

### 🏪 应用商店
- **动态应用加载**：支持从仓库动态安装应用
- **分类浏览**：按类别（工具、媒体、开发等）浏览应用
- **搜索功能**：快速查找需要的应用
- **一键安装/卸载**：简单的应用管理

### 📁 内置应用

#### 文件管理器
- 浏览文件和文件夹
- 上传文件
- 创建新文件夹
- 文件预览

#### 系统设置
- 显示设置
- 主题切换
- 系统信息

## 技术栈

- **React 18** - 核心框架
- **TypeScript** - 类型安全
- **Vite** - 快速构建工具
- **Tailwind CSS** - 现代化样式
- **Zustand** - 轻量级状态管理
- **Framer Motion** - 流畅动画
- **Lucide React** - 图标库

## 项目结构

```
src/
├── components/          # 通用组件
│   ├── Desktop/        # 桌面环境
│   ├── Window/         # 窗口组件
│   ├── Taskbar/        # 任务栏
│   └── AppStore/       # 应用商店
├── apps/               # 内置应用
│   ├── FileManager/    # 文件管理器
│   └── Settings/       # 系统设置
├── stores/             # 状态管理
│   └── systemStore.ts  # 系统状态
├── types/              # TypeScript 类型
└── App.tsx             # 主应用
```

## 快速开始

### 安装依赖
```bash
npm install --legacy-peer-deps --cache /tmp/npm-cache
```

### 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:5173 查看应用

### 构建生产版本
```bash
npm run build
```

## 核心功能

### 窗口管理系统
- 拖拽移动窗口
- 调整窗口大小
- 最小化/最大化
- 窗口焦点管理
- Z-index 层级管理

### 应用系统
- 动态应用注册
- 应用安装/卸载
- 应用仓库管理
- 组件懒加载

### 状态管理
使用 Zustand 管理全局状态：
- 窗口列表
- 已安装应用
- 应用仓库
- 系统配置

## 扩展性

### 添加新应用

1. 在 `src/apps/` 创建新应用组件
2. 在 `App.tsx` 的应用仓库中注册
3. 在 `getAppComponent` 函数中添加路由

示例：
```typescript
{
  id: 'my-app',
  name: '我的应用',
  icon: '🎯',
  version: '1.0.0',
  description: '应用描述',
  installed: false,
  category: 'utilities',
  component: MyAppComponent,
}
```

### 自定义主题
在 `tailwind.config.js` 中修改主题配置

### 添加动画
使用 Framer Motion 添加自定义动画效果

## 设计理念

- **用户友好**：直观的操作系统界面
- **高性能**：优化的渲染和状态管理
- **可扩展**：模块化架构，易于添加新功能
- **美观**：现代化的 UI 设计和流畅动画
- **响应式**：适配不同屏幕尺寸

## 未来计划

- [ ] 文件上传/下载功能
- [ ] 用户认证系统
- [ ] Docker 容器管理
- [ ] 系统监控面板
- [ ] 多用户支持
- [ ] 移动端适配
- [ ] 插件系统
- [ ] 主题市场

## 许可证

MIT
