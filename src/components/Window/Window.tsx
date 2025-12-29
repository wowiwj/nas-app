import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Maximize2, Minimize2 } from 'lucide-react';
import { useSystemStore } from '../../stores/systemStore';
import type { Window as WindowType } from '../../types';

interface WindowProps {
  window: WindowType;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({ window, children }) => {
  const { closeWindow, focusWindow, minimizeWindow, maximizeWindow, updateWindowPosition, updateWindowSize, isTaskbarVisible } = useSystemStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeDirection, setResizeDirection] = useState('');
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-header')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - window.x,
        y: e.clientY - window.y,
      });
      focusWindow(window.id);
    }
  };

  const handleResizeStart = (e: React.MouseEvent, direction: string) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeDirection(direction);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: window.width,
      height: window.height,
    });
    focusWindow(window.id);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && !window.maximized) {
      updateWindowPosition(
        window.id,
        e.clientX - dragOffset.x,
        e.clientY - dragOffset.y
      );
    }

    if (isResizing && !window.maximized) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;

      let newWidth = resizeStart.width;
      let newHeight = resizeStart.height;
      let newX = window.x;
      let newY = window.y;

      if (resizeDirection.includes('e')) {
        newWidth = Math.max(400, resizeStart.width + deltaX);
      }
      if (resizeDirection.includes('w')) {
        newWidth = Math.max(400, resizeStart.width - deltaX);
        newX = window.x + (resizeStart.width - newWidth);
      }
      if (resizeDirection.includes('s')) {
        newHeight = Math.max(300, resizeStart.height + deltaY);
      }
      if (resizeDirection.includes('n')) {
        newHeight = Math.max(300, resizeStart.height - deltaY);
        newY = window.y + (resizeStart.height - newHeight);
      }

      updateWindowSize(window.id, newWidth, newHeight);
      if (newX !== window.x || newY !== window.y) {
        updateWindowPosition(window.id, newX, newY);
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragOffset, resizeStart, resizeDirection]);

  if (window.minimized) return null;

  const taskbarWidth = isTaskbarVisible ? 64 : 0;
  const menuBarHeight = 32; // h-8 = 32px
  const windowStyle = window.maximized
    ? { x: taskbarWidth, y: menuBarHeight, width: `calc(100vw - ${taskbarWidth}px)`, height: `calc(100vh - ${menuBarHeight}px)` }
    : { x: window.x, y: window.y, width: window.width, height: window.height };

  return (
    <motion.div
      ref={windowRef}
      className={`absolute bg-white/95 backdrop-blur-xl rounded-lg shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col border border-gray-200/50 ${
        window.focused ? 'ring-1 ring-blue-400/50' : ''
      }`}
      style={{
        left: windowStyle.x,
        top: windowStyle.y,
        width: windowStyle.width,
        height: windowStyle.height,
        zIndex: window.zIndex,
      }}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.2 }}
      onMouseDown={() => focusWindow(window.id)}
    >
      <div
        className="window-header bg-gradient-to-b from-gray-50/90 to-gray-100/90 backdrop-blur-xl px-4 py-3 flex items-center justify-between cursor-move select-none border-b border-gray-200/50"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <span className="text-xl">{window.icon}</span>
          <span className="font-medium text-gray-700 text-sm">{window.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => minimizeWindow(window.id)}
            className="p-1 hover:bg-gray-300/50 rounded transition-colors"
          >
            <Minus size={16} />
          </button>
          <button
            onClick={() => maximizeWindow(window.id)}
            className="p-1 hover:bg-gray-300/50 rounded transition-colors"
          >
            {window.maximized ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
          <button
            onClick={() => closeWindow(window.id)}
            className="p-1 hover:bg-red-500 hover:text-white rounded transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-white/80 backdrop-blur-sm relative">
        {children}

        {!window.maximized && (
          <>
            <div
              className="absolute top-0 left-0 right-0 h-1 cursor-n-resize"
              onMouseDown={(e) => handleResizeStart(e, 'n')}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-1 cursor-s-resize"
              onMouseDown={(e) => handleResizeStart(e, 's')}
            />
            <div
              className="absolute top-0 bottom-0 left-0 w-1 cursor-w-resize"
              onMouseDown={(e) => handleResizeStart(e, 'w')}
            />
            <div
              className="absolute top-0 bottom-0 right-0 w-1 cursor-e-resize"
              onMouseDown={(e) => handleResizeStart(e, 'e')}
            />
            <div
              className="absolute top-0 left-0 w-3 h-3 cursor-nw-resize"
              onMouseDown={(e) => handleResizeStart(e, 'nw')}
            />
            <div
              className="absolute top-0 right-0 w-3 h-3 cursor-ne-resize"
              onMouseDown={(e) => handleResizeStart(e, 'ne')}
            />
            <div
              className="absolute bottom-0 left-0 w-3 h-3 cursor-sw-resize"
              onMouseDown={(e) => handleResizeStart(e, 'sw')}
            />
            <div
              className="absolute bottom-0 right-0 w-3 h-3 cursor-se-resize"
              onMouseDown={(e) => handleResizeStart(e, 'se')}
            />
          </>
        )}
      </div>
    </motion.div>
  );
};
