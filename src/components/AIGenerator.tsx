import React, { useState, useEffect } from 'react';
import { Sparkles, Loader, AlertCircle, Key, Trash2 } from 'lucide-react';
import { GeminiService } from '../services/geminiService';

interface Props {
  onFileGenerated: (name: string, content: string) => void;
}

export default function AIGenerator({ onFileGenerated }: Props) {
  const [apiKey, setApiKey] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('Tạo bài tập toán cho trẻ em lớp 1-2. Bao gồm: so sánh số (2 ... 3), tìm số lớn nhất/nhỏ nhất (5, 11, 25, 1, 4), và cộng trừ (2 + 3 = ..., 7 - ... = 4). Tạo đa dạng các dạng bài tập với số từ 1 đến 20.');

  useEffect(() => {
    // Load saved API key
    const savedApiKey = localStorage.getItem('gemini-api-key');
    if (savedApiKey) {
      setApiKey(savedApiKey);
    } else {
      setShowApiKeyInput(true);
    }
  }, []);

  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('gemini-api-key', apiKey.trim());
      setShowApiKeyInput(false);
    }
  };

  const deleteApiKey = () => {
    localStorage.removeItem('gemini-api-key');
    setApiKey('');
    setShowApiKeyInput(true);
  };

  const generateQuestions = async () => {
    if (!apiKey.trim()) {
      setShowApiKeyInput(true);
      return;
    }

    if (!customPrompt.trim()) {
      setError('Vui lòng nhập prompt để tạo bài tập');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const geminiService = new GeminiService(apiKey);
      const content = await geminiService.generateQuestions('custom', 'easy', 20, customPrompt);
      
      const fileName = `bai-tap-ai-${Date.now()}.txt`;
      onFileGenerated(fileName, content);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full p-2">
            <Sparkles size={24} />
          </div>
          <h2 className="text-2xl font-bold">🤖 Tạo bài tập bằng AI</h2>
        </div>
        
        {apiKey && !showApiKeyInput && (
          <button
            onClick={deleteApiKey}
            className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-xl transition-all duration-300"
            title="Xóa API Key"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {!apiKey || showApiKeyInput ? (
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Google Gemini API Key:
          </label>
          <div className="flex space-x-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Nhập API key của bạn..."
              className="flex-1 border-2 border-gray-300 rounded-xl px-4 py-2 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={saveApiKey}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-bold"
            >
              Lưu
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Lấy API key miễn phí tại: <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-500 underline">Google AI Studio</a>
          </p>
        </div>
      ) : (
        <div className="mb-6 bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Key className="text-green-600" size={20} />
            <span className="text-green-700 font-medium">API Key đã được lưu</span>
          </div>
          <button
            onClick={() => setShowApiKeyInput(true)}
            className="text-blue-500 hover:text-blue-700 text-sm underline"
          >
            Thay đổi
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border-2 border-red-400 rounded-xl p-4 mb-6 flex items-center space-x-2">
          <AlertCircle className="text-red-600" size={20} />
          <p className="text-red-700 font-medium">{error}</p>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Mô tả bài tập muốn tạo:
          </label>
          <textarea
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none resize-none"
            rows={4}
            placeholder="Ví dụ: Tạo bài tập cộng trừ trong phạm vi 1-20 cho trẻ em lớp 1..."
          />
        </div>

        <button
          onClick={generateQuestions}
          disabled={isGenerating || !apiKey || !customPrompt.trim()}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 disabled:hover:scale-100"
        >
          {isGenerating ? (
            <>
              <Loader className="animate-spin" size={24} />
              <span>AI đang tạo bài tập...</span>
            </>
          ) : (
            <>
              <Sparkles size={24} />
              <span>Tạo bài tập bằng AI</span>
            </>
          )}
        </button>

        <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-4">
          <h3 className="font-bold text-purple-800 mb-2">💡 Gợi ý prompt hay:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
            <button
              onClick={() => setCustomPrompt('Tạo bài tập so sánh số cho trẻ em lớp 1. Bao gồm: so sánh đơn giản (2 ... 3), tìm số ở giữa (3 < ... < 5), và so sánh với phép tính (8 ... 1 + 7). Số từ 1 đến 10.')}
              className="text-left p-2 bg-white rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              🔍 So sánh số cơ bản
            </button>
            <button
              onClick={() => setCustomPrompt('Tạo bài tập cộng trừ cho trẻ em lớp 1-2. Bao gồm: tìm kết quả (2 + 3 = ...), tìm số hạng (7 - ... = 4), và phép tính phức hợp (2 + 3 - 1 = ...). Số từ 1 đến 20.')}
              className="text-left p-2 bg-white rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              🧮 Cộng trừ cơ bản
            </button>
            <button
              onClick={() => setCustomPrompt('Tạo bài tập tìm số lớn nhất và nhỏ nhất cho trẻ em lớp 1-2. Mỗi dãy có 4-5 số trong khoảng 1-30. Định dạng: "5, 11, 25, 1, 4 (25,1)"')}
              className="text-left p-2 bg-white rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              🎯 Tìm Max/Min
            </button>
            <button
              onClick={() => setCustomPrompt('Tạo bài tập toán tổng hợp cho trẻ em lớp 2. Kết hợp so sánh, cộng trừ, và tìm max/min. Số từ 1 đến 50. Tạo đa dạng các dạng bài tập.')}
              className="text-left p-2 bg-white rounded-lg hover:bg-blue-50 transition-all duration-300"
            >
              🌈 Tổng hợp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}