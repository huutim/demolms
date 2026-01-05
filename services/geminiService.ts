
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Correct initialization using process.env.API_KEY directly
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async getTutorResponse(history: { role: 'user' | 'model', text: string }[], currentContext: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
          ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        ],
        config: {
          systemInstruction: `Bạn là một trợ lý giảng dạy (Tutor) thông minh tại EduSphere LMS. 
          Bối cảnh hiện tại của bài học: ${currentContext}. 
          Hãy trả lời ngắn gọn, thân thiện và khuyến khích học sinh. Giải thích các khái niệm phức tạp một cách đơn giản.`,
        }
      });
      // Correct text extraction using the .text property
      return response.text || "Xin lỗi, mình đang gặp chút trục trặc trong việc xử lý câu hỏi.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Có lỗi xảy ra khi kết nối với AI. Vui lòng thử lại sau.";
    }
  }

  async summarizeLesson(content: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Tóm tắt nội dung bài học sau đây trong 3-5 ý chính:\n\n${content}`,
        config: {
          systemInstruction: "Tóm tắt bài học một cách súc tích và dễ hiểu bằng tiếng Việt.",
        }
      });
      // Correct text extraction using the .text property
      return response.text;
    } catch (error) {
      return "Không thể tóm tắt nội dung vào lúc này.";
    }
  }

  async generateQuiz(content: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Dựa trên nội dung sau, tạo 3 câu hỏi trắc nghiệm (mỗi câu 4 lựa chọn):\n\n${content}`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                correctIndex: { type: Type.INTEGER }
              },
              required: ["question", "options", "correctIndex"]
            }
          }
        }
      });
      // Trim and parse text correctly
      const jsonStr = response.text?.trim() || '[]';
      return JSON.parse(jsonStr);
    } catch (error) {
      return [];
    }
  }
}

export const gemini = new GeminiService();
