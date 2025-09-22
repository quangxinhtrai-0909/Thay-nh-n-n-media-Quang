
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

interface ImageData {
  base64: string;
  mimeType: string;
}

export async function generateScene(
  productImage: ImageData, 
  prompt: string, 
  customBackground?: ImageData
): Promise<string> {
  try {
    const parts = [
      {
        inlineData: {
          data: productImage.base64,
          mimeType: productImage.mimeType,
        },
      },
      ...(customBackground ? [{
        inlineData: {
          data: customBackground.base64,
          mimeType: customBackground.mimeType,
        },
      }] : []),
      {
        text: prompt,
      },
    ];

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts,
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

    if (imagePart && imagePart.inlineData) {
      return imagePart.inlineData.data;
    } else {
      const textPart = response.text;
      if (textPart) {
          throw new Error(`AI returned text instead of an image: "${textPart}"`);
      }
      throw new Error("Không thể tạo ảnh. Phản hồi từ AI không chứa dữ liệu hình ảnh.");
    }
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error && error.message.includes('429')) {
        throw new Error("Lỗi: Quá nhiều yêu cầu. Vui lòng thử lại sau giây lát.");
    }
    throw new Error("Quá trình tạo ảnh bằng AI đã thất bại. Nguyên nhân có thể do ảnh đầu vào không hợp lệ hoặc bị từ chối vì lý do an toàn. Vui lòng thử lại.");
  }
}
