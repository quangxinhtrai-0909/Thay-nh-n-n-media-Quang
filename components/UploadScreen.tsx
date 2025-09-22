
import React, { useState, useCallback } from 'react';
import { UploadIcon, SparklesIcon } from './icons';

interface UploadScreenProps {
  onImageUpload: (file: File) => void;
}

const UploadScreen: React.FC<UploadScreenProps> = ({ onImageUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  }, [onImageUpload]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brand-dark p-8 font-sans text-brand-light">
      <div className="text-center mb-8">
        <SparklesIcon className="w-16 h-16 text-brand-primary mx-auto mb-4" />
        <h1 className="text-4xl font-bold tracking-tight">Trợ Lý Ảnh Sản Phẩm AI</h1>
        <p className="text-lg text-gray-400 mt-2">
          Biến ảnh sản phẩm thô thành ảnh bán hàng chuyên nghiệp chỉ trong vài phút.
        </p>
      </div>

      <div
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`relative w-full max-w-2xl border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${isDragging ? 'border-brand-primary bg-brand-secondary' : 'border-gray-600'}`}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/webp"
        />
        <label htmlFor="file-upload" className="flex flex-col items-center justify-center cursor-pointer">
          <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
          <span className="text-xl font-semibold">Kéo & thả ảnh vào đây</span>
          <span className="text-gray-400 mt-1">hoặc</span>
          <span className="mt-2 px-6 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primary-hover transition-colors">
            Chọn tệp từ máy tính
          </span>
          <p className="text-xs text-gray-500 mt-6">Hỗ trợ PNG, JPG, WEBP. Tốt nhất là ảnh đã tách nền.</p>
        </label>
      </div>
    </div>
  );
};

export default UploadScreen;
