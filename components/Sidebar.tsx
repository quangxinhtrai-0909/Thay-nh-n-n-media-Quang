
import React, { useState, useCallback } from 'react';
import type { Tone, Preset, Resolution } from '../types';
import { BACKGROUND_PRESETS, TONES, RESOLUTIONS, ASPECT_RATIOS } from '../constants';
import { SparklesIcon, DownloadIcon, UploadIcon } from './icons';

interface CustomBackgroundUploaderProps {
  onUpload: (file: File) => void;
  onRemove: () => void;
  customBackground: { base64: string; mimeType: string; } | null;
}

const CustomBackgroundUploader: React.FC<CustomBackgroundUploaderProps> = ({ onUpload, onRemove, customBackground }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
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
      onUpload(e.dataTransfer.files[0]);
    }
  }, [onUpload]);

  if (customBackground) {
    return (
        <div className="p-3 bg-gray-700 rounded-lg">
            <p className="text-sm text-gray-300 font-medium mb-2">Ảnh nền đã tải lên:</p>
            <div className="relative group">
                <img 
                    src={`data:${customBackground.mimeType};base64,${customBackground.base64}`} 
                    alt="Custom background preview"
                    className="rounded-md w-full h-auto object-cover max-h-40"
                />
                <button 
                    onClick={onRemove}
                    className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove custom background"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative w-full border-2 border-dashed rounded-lg p-6 text-center transition-all duration-300 ${isDragging ? 'border-brand-primary bg-brand-primary/10' : 'border-gray-600'}`}
    >
      <input
        type="file"
        id="bg-file-upload"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
      />
      <label htmlFor="bg-file-upload" className="flex flex-col items-center justify-center cursor-pointer">
        <UploadIcon className="w-8 h-8 text-gray-500 mb-2" />
        <span className="text-sm font-semibold">Kéo & thả ảnh nền</span>
        <span className="text-gray-400 text-xs mt-1">hoặc</span>
        <span className="mt-2 px-4 py-1 text-sm bg-gray-600 text-white font-semibold rounded-md hover:bg-gray-500 transition-colors">
          Chọn tệp
        </span>
      </label>
    </div>
  );
};

interface SidebarProps {
  selectedCategory: Preset;
  setSelectedCategory: (category: Preset) => void;
  selectedPrompt: string;
  setSelectedPrompt: (prompt: string) => void;
  selectedTone: Tone;
  setSelectedTone: (tone: Tone) => void;
  resolution: Resolution;
  setResolution: (resolution: Resolution) => void;
  isLoading: boolean;
  generatedImage: string | null;
  onGenerate: () => void;
  onDownload: () => void;
  customBackground: { base64: string; mimeType: string; } | null;
  onCustomBackgroundUpload: (file: File) => void;
  onCustomBackgroundRemove: () => void;
  aspectRatio: string;
  setAspectRatio: (ratio: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedPrompt,
  setSelectedPrompt,
  selectedTone,
  setSelectedTone,
  resolution,
  setResolution,
  isLoading,
  generatedImage,
  onGenerate,
  onDownload,
  customBackground,
  onCustomBackgroundUpload,
  onCustomBackgroundRemove,
  aspectRatio,
  setAspectRatio,
}) => {

  const handleCategorySelect = (category: Preset) => {
    setSelectedCategory(category);
    if (category.prompts.length > 0) {
      setSelectedPrompt(category.prompts[0].prompt);
    } else {
      setSelectedPrompt('');
    }
  };

  return (
    <aside className="w-96 bg-brand-secondary p-6 flex flex-col overflow-y-auto shrink-0 border-r border-gray-700">
      <div className="flex-1 space-y-8">
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">1. Chọn phong cách</h2>
          <div className="grid grid-cols-3 gap-3">
            {BACKGROUND_PRESETS.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategorySelect(category)}
                className={`flex flex-col items-center justify-center p-3 rounded-lg aspect-square transition-all duration-200 border-2 ${selectedCategory.name === category.name ? 'bg-brand-primary/20 border-brand-primary text-white' : 'bg-gray-700 border-transparent text-gray-300 hover:bg-gray-600'}`}
                aria-label={category.name}
                title={category.name}
              >
                <category.icon className="w-8 h-8 mb-2" />
                <span className="text-sm font-semibold tracking-tight">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
           <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{selectedCategory.name === 'Tùy chỉnh' ? '2. Tải lên nền của bạn' : '2. Chọn bối cảnh chi tiết'}</h2>
            {selectedCategory.name === 'Tùy chỉnh' ? (
                <CustomBackgroundUploader
                    customBackground={customBackground}
                    onUpload={onCustomBackgroundUpload}
                    onRemove={onCustomBackgroundRemove}
                />
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {selectedCategory.prompts.map((promptObj) => (
                  <label key={promptObj.name} className="flex items-start p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors has-[:checked]:bg-brand-primary/20 has-[:checked]:ring-2 has-[:checked]:ring-brand-primary">
                    <input
                      type="radio"
                      name="prompt"
                      value={promptObj.prompt}
                      checked={selectedPrompt === promptObj.prompt}
                      onChange={(e) => setSelectedPrompt(e.target.value)}
                      className="h-4 w-4 mt-0.5 shrink-0 text-brand-primary bg-gray-800 border-gray-600 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-gray-700"
                    />
                    <span className="ml-3 text-sm text-gray-300 font-medium">{promptObj.name}</span>
                  </label>
                ))}
              </div>
            )}
        </div>

        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">3. Tinh chỉnh ánh sáng</h2>
          <div className="flex bg-gray-700 rounded-lg p-1">
            {TONES.map((tone) => (
              <button
                key={tone.value}
                onClick={() => setSelectedTone(tone)}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${selectedTone.value === tone.value ? 'bg-brand-primary text-white shadow' : 'text-gray-300 hover:bg-gray-600'}`}
              >
                {tone.label}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">4. Chọn chất lượng ảnh</h2>
          <div className="flex bg-gray-700 rounded-lg p-1">
            {RESOLUTIONS.map((res) => (
              <button
                key={res.value}
                onClick={() => setResolution(res)}
                className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${resolution.value === res.value ? 'bg-brand-primary text-white shadow' : 'text-gray-300 hover:bg-gray-600'}`}
              >
                {res.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-700 mt-6">
        {generatedImage && !isLoading ? (
          <div className="space-y-4">
            <div>
              <label htmlFor="aspect-ratio-select" className="block text-xs font-medium text-gray-400 mb-1.5">
                Tỷ lệ khung hình khi tải:
              </label>
              <select
                id="aspect-ratio-select"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block p-2.5"
                aria-label="Chọn tỷ lệ khung hình"
              >
                {ASPECT_RATIOS.map(ratio => (
                  <option key={ratio.value} value={ratio.value}>{ratio.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onGenerate}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-bold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200"
              >
                <SparklesIcon className="w-5 h-5" />
                Thử lại
              </button>
              <button
                onClick={onDownload}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-bold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors duration-200"
              >
                <DownloadIcon className="w-5 h-5" />
                Tải xuống
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={onGenerate}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-bold text-white bg-brand-primary rounded-lg hover:bg-brand-primary-hover transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <SparklesIcon className="w-5 h-5" />
            {isLoading ? "Đang xử lý..." : "Sinh nền AI"}
          </button>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
