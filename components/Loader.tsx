
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "AI đang phác thảo ý tưởng...",
  "Tinh chỉnh bố cục và ánh sáng...",
  "Thêm các chi tiết chân thực...",
  "Tạo bóng đổ cho sản phẩm...",
  "Sắp xong rồi, chờ một chút nhé!",
];

const Loader: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50 transition-opacity duration-300">
      <div className="w-16 h-16 border-4 border-t-brand-primary border-gray-600 rounded-full animate-spin"></div>
      <p className="mt-6 text-lg text-brand-light font-semibold animate-pulse">{loadingMessages[messageIndex]}</p>
    </div>
  );
};

export default Loader;
