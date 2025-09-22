
import React from 'react';
import { SparklesIcon, ResetIcon } from './icons';

interface HeaderProps {
  onStartOver: () => void;
}

const Header: React.FC<HeaderProps> = ({ onStartOver }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-brand-secondary border-b border-gray-700 shadow-md z-10">
      <div className="flex items-center gap-3">
        <SparklesIcon className="w-8 h-8 text-brand-primary" />
        <h1 className="text-xl font-bold text-white tracking-tight">Trợ Lý Ảnh Sản Phẩm AI</h1>
      </div>
      <button
        onClick={onStartOver}
        className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-brand-light bg-gray-600 hover:bg-gray-500 rounded-lg transition-colors duration-200"
      >
        <ResetIcon className="w-4 h-4" />
        Làm lại từ đầu
      </button>
    </header>
  );
};

export default Header;
