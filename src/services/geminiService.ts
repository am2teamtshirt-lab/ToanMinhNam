interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

export class GeminiService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateQuestions(
    type: 'custom',
    difficulty: 'easy',
    count: number = 20,
    customPrompt: string
  ): Promise<string> {
    const prompt = this.buildCustomPrompt(customPrompt, count);

    try {
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 2048,
          }
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data: GeminiResponse = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
        throw new Error('Không nhận được phản hồi từ AI');
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw new Error('Không thể tạo bài tập. Vui lòng kiểm tra kết nối mạng và API key.');
    }
  }

  private buildCustomPrompt(customPrompt: string, count: number): string {
    return `Tạo ${count} bài tập toán theo yêu cầu: ${customPrompt}

ĐỊNH DẠNG BẮT BUỘC - mỗi dòng phải có cấu trúc:
"Loại bài tập: [nội dung bài toán]"

VÍ DỤ:
Viết dấu thích hợp: 4 ... 6 (<)
Điền số thích hợp: 1 < ... < 4 (3)
Điền dấu thích hợp: 7 + 2 ... 9 (=)
Tính kết quả: 5 + 2 = ... (7)

Chỉ trả về các dòng bài tập theo định dạng trên, không thêm tiêu đề hay giải thích gì khác.`;
  }
}