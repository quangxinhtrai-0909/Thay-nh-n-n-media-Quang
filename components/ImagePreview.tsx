
import React from 'react';
import Loader from './Loader';

interface ImagePreviewProps {
  originalImage: string;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ originalImage, generatedImage, isLoading, error }) => {
  return (
    <main className="flex-1 p-8 bg-brand-dark flex flex-col items-center justify-center relative overflow-hidden">
      {isLoading && <Loader />}
      
      {error && !isLoading && (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-20">
          <div className="text-center p-8 bg-red-900 bg-opacity-50 border border-red-500 rounded-lg max-w-md">
            <h3 className="text-xl font-bold text-red-300">Đã xảy ra lỗi</h3>
            <p className="mt-2 text-red-200">{error}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full h-full">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-gray-400 mb-4">Ảnh gốc</h2>
          <div className="w-full h-full max-h-[70vh] aspect-square bg-brand-secondary rounded-xl flex items-center justify-center p-4">
            <img src={originalImage} alt="Sản phẩm gốc" className="max-w-full max-h-full object-contain" />
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-lg font-semibold text-gray-400 mb-4">Kết quả từ AI</h2>
          <div className="w-full h-full max-h-[70vh] aspect-square bg-brand-secondary rounded-xl flex items-center justify-center p-4 relative">
            {generatedImage ? (
              <img src={generatedImage} alt="Sản phẩm do AI tạo" className="max-w-full max-h-full object-contain" />
            ) : (
               !isLoading && <p className="text-gray-500">Kết quả sẽ hiển thị ở đây</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default ImagePreview;
