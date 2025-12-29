import { useState } from 'react';
import { Folder, File, ChevronRight, Home, HardDrive, Upload, FolderPlus } from 'lucide-react';
import { motion } from 'framer-motion';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  modified: string;
}

export const FileManager = () => {
  const [currentPath, setCurrentPath] = useState('/');
  const [files] = useState<FileItem[]>([
    { id: '1', name: 'Documents', type: 'folder', modified: '2024-01-15' },
    { id: '2', name: 'Pictures', type: 'folder', modified: '2024-01-14' },
    { id: '3', name: 'Videos', type: 'folder', modified: '2024-01-13' },
    { id: '4', name: 'Music', type: 'folder', modified: '2024-01-12' },
    { id: '5', name: 'Downloads', type: 'folder', modified: '2024-01-11' },
    { id: '6', name: 'README.md', type: 'file', size: '2.4 KB', modified: '2024-01-10' },
    { id: '7', name: 'config.json', type: 'file', size: '1.2 KB', modified: '2024-01-09' },
  ]);

  return (
    <div className="h-full flex bg-gradient-to-b from-gray-50/50 to-white/50 backdrop-blur-sm">
      <div className="w-48 bg-white/80 backdrop-blur-xl border-r border-gray-200/50 p-4">
        <div className="space-y-2">
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100/80 rounded-lg transition-all text-gray-700">
            <Home size={18} />
            <span className="text-sm">主页</span>
          </button>
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-100/80 rounded-lg transition-all text-gray-700">
            <HardDrive size={18} />
            <span className="text-sm">存储</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Home size={16} />
            <ChevronRight size={16} />
            <span>{currentPath}</span>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 bg-blue-500/90 text-white rounded-lg hover:bg-blue-600 transition-all shadow-sm hover:shadow active:scale-95">
              <Upload size={16} />
              上传
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-gray-100/80 text-gray-700 rounded-lg hover:bg-gray-200/80 transition-all active:scale-95">
              <FolderPlus size={16} />
              新建文件夹
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="grid grid-cols-6 gap-4">
            {files.map((file, index) => (
              <motion.div
                key={file.id}
                className="flex flex-col items-center gap-2 p-4 hover:bg-white/80 rounded-lg cursor-pointer group transition-all"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05 }}
              >
                {file.type === 'folder' ? (
                  <Folder size={48} className="text-blue-500 drop-shadow-sm" />
                ) : (
                  <File size={48} className="text-gray-400 drop-shadow-sm" />
                )}
                <span className="text-sm text-center text-gray-700 group-hover:text-blue-600">
                  {file.name}
                </span>
                {file.size && (
                  <span className="text-xs text-gray-400">{file.size}</span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
