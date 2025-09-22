
import React, { useState, useCallback } from 'react';
import { generateScene } from './services/geminiService';
import { BACKGROUND_PRESETS, TONES, ASPECT_RATIOS, RESOLUTIONS } from './constants';
import type { Tone, Preset, Resolution } from './types';
import UploadScreen from './components/UploadScreen';
import Sidebar from './components/Sidebar';
import ImagePreview from './components/ImagePreview';
import Header from './components/Header';

interface ImageObject {
  base64: string;
  mimeType: string;
}

interface OriginalImage extends ImageObject {
  name: string;
}

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<OriginalImage | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedCategory, setSelectedCategory] = useState<Preset>(BACKGROUND_PRESETS[0]);
  const [selectedPrompt, setSelectedPrompt] = useState<string>(BACKGROUND_PRESETS[0].prompts[0].prompt);
  const [selectedTone, setSelectedTone] = useState<Tone>(TONES[2]);
  const [resolution, setResolution] = useState<Resolution>(RESOLUTIONS[2]); // Default to High

  const [customBackground, setCustomBackground] = useState<ImageObject | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>(ASPECT_RATIOS[0].value);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage({
        base64: (reader.result as string).split(',')[1],
        mimeType: file.type,
        name: file.name
      });
      setGeneratedImage(null);
      setError(null);
    };
    reader.onerror = () => {
      setError("Đã xảy ra lỗi khi đọc tệp. Vui lòng thử lại.");
    };
    reader.readAsDataURL(file);
  };

  const handleCustomBackgroundUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setCustomBackground({
        base64: (reader.result as string).split(',')[1],
        mimeType: file.type,
      });
      setError(null);
    };
    reader.onerror = () => {
      setError("Đã xảy ra lỗi khi đọc tệp nền. Vui lòng thử lại.");
    };
    reader.readAsDataURL(file);
  };

  const handleCustomBackgroundRemove = () => {
    setCustomBackground(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage) {
      setError("Vui lòng tải ảnh sản phẩm lên trước.");
      return;
    }

    if (selectedCategory.name === "Tùy chỉnh" && !customBackground) {
      setError("Vui lòng tải lên ảnh nền tùy chỉnh trước khi tạo.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      let fullPrompt: string;
      const shouldUseCustomBg = selectedCategory.name === "Tùy chỉnh" && customBackground;

      let resolutionPrompt = '';
      switch (resolution.value) {
        case 'high':
          resolutionPrompt = "Hình ảnh cuối cùng phải có độ phân giải cao, sắc nét, chất lượng chuyên nghiệp.";
          break;
        case 'medium':
          resolutionPrompt = "Hình ảnh cuối cùng phải có độ phân giải trung bình, phù hợp để sử dụng trên web.";
          break;
        case 'low':
          resolutionPrompt = "Tạo ảnh nhanh với độ phân giải thấp để xem trước.";
          break;
      }

      if (shouldUseCustomBg) {
        fullPrompt = `**Mục tiêu:** Tạo một bức ảnh ghép sản phẩm chuyên nghiệp.
**Bước 1: Tách nền sản phẩm.** Phân tích ảnh sản phẩm. Tách nền gốc một cách hoàn hảo, chỉ giữ lại sản phẩm chính với các cạnh sắc nét.
**Bước 2: Phân tích bối cảnh.** Ảnh thứ hai là bối cảnh mới. Phân tích nguồn sáng, góc nhìn, tông màu (${selectedTone.label}) của nó.
**Bước 3: Ghép và hài hòa.** Đặt sản phẩm đã tách nền vào bối cảnh. Tỷ lệ và góc nhìn của sản phẩm phải khớp tự nhiên. **YÊU CẦU:** Không bóp méo, kéo dài hay thay đổi hình dạng sản phẩm gốc.
**Bước 4: Ánh sáng và bóng đổ.** Chiếu sáng lại sản phẩm để phù hợp với bối cảnh. Tạo bóng đổ mềm mại, chân thực.
**Bước 5: Hoàn thiện.** Hiệu chỉnh màu sắc để sản phẩm hòa nhập hoàn toàn. ${resolutionPrompt}
**LỆNH TUYỆT ĐỐI:** Chỉ trả về HÌNH ẢNH. KHÔNG viết bất kỳ văn bản nào.`;
      } else {
        fullPrompt = `Sử dụng ảnh sản phẩm được cung cấp, đặt nó một cách tự nhiên vào bối cảnh sau: "${selectedPrompt}". Điều chỉnh ánh sáng trên sản phẩm để phù hợp với bối cảnh (${selectedTone.label}). Tạo bóng đổ chân thực. Sản phẩm là tâm điểm. ${resolutionPrompt}
**YÊU CẦU:** Không bóp méo, kéo dài hay thay đổi hình dạng sản phẩm gốc.
**LỆNH TUYỆT ĐỐI:** Chỉ trả về HÌNH ẢNH. KHÔNG viết bất kỳ văn bản nào.`;
      }
      
      const resultBase64 = await generateScene(
        { base64: originalImage.base64, mimeType: originalImage.mimeType }, 
        fullPrompt, 
        shouldUseCustomBg ? customBackground : undefined
      );
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Đã xảy ra lỗi không xác định từ AI. Vui lòng thử lại.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, selectedPrompt, selectedTone, customBackground, selectedCategory, resolution]);

  const handleStartOver = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
    setSelectedCategory(BACKGROUND_PRESETS[0]);
    setSelectedPrompt(BACKGROUND_PRESETS[0].prompts[0].prompt);
    setCustomBackground(null);
    setAspectRatio(ASPECT_RATIOS[0].value);
    setResolution(RESOLUTIONS[2]);
  };
  
  const downloadImage = () => {
    if (!generatedImage) return;

    if (aspectRatio === 'original') {
        const link = document.createElement('a');
        link.href = generatedImage;
        const originalName = originalImage?.name.split('.')[0] || 'san-pham';
        link.download = `${originalName}-AI.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
    }

    const img = new Image();
    img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let sx = 0, sy = 0, sWidth = img.width, sHeight = img.height;
        const [w, h] = aspectRatio.split(':').map(Number);

        // For Etsy 3000x3000px, which is 1:1 ratio.
        if (aspectRatio === '3000:3000') {
            canvas.width = 3000;
            canvas.height = 3000;

            const sourceRatio = img.width / img.height;
            if (sourceRatio > 1) { // Wider than tall
                sHeight = img.height;
                sWidth = sHeight;
                sx = (img.width - sWidth) / 2;
            } else { // Taller than wide or square
                sWidth = img.width;
                sHeight = sWidth;
                sy = (img.height - sHeight) / 2;
            }
            ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, 3000, 3000);

        } else {
            const targetRatio = w / h;
            const sourceRatio = img.width / img.height;

            if (sourceRatio > targetRatio) { // Image is wider than target, crop width
                sWidth = img.height * targetRatio;
                sx = (img.width - sWidth) / 2;
            } else { // Image is taller than target, crop height
                sHeight = img.width / targetRatio;
                sy = (img.height - sHeight) / 2;
            }
            
            canvas.width = sWidth;
            canvas.height = sHeight;
            
            ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, sWidth, sHeight);
        }


        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        const originalName = originalImage?.name.split('.')[0] || 'san-pham';
        link.download = `${originalName}-AI-${aspectRatio.replace(':', 'x')}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    img.src = generatedImage;
  };


  if (!originalImage) {
    return <UploadScreen onImageUpload={handleImageUpload} />;
  }

  return (
    <div className="flex flex-col h-screen bg-brand-dark text-brand-light font-sans">
      <Header onStartOver={handleStartOver} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedPrompt={selectedPrompt}
          setSelectedPrompt={setSelectedPrompt}
          selectedTone={selectedTone}
          setSelectedTone={setSelectedTone}
          resolution={resolution}
          setResolution={setResolution}
          isLoading={isLoading}
          generatedImage={generatedImage}
          onGenerate={handleGenerate}
          onDownload={downloadImage}
          customBackground={customBackground}
          onCustomBackgroundUpload={handleCustomBackgroundUpload}
          onCustomBackgroundRemove={handleCustomBackgroundRemove}
          aspectRatio={aspectRatio}
          setAspectRatio={setAspectRatio}
        />
        <ImagePreview
          originalImage={`data:${originalImage.mimeType};base64,${originalImage.base64}`}
          generatedImage={generatedImage}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
};

export default App;
