import React, { useState, useEffect } from 'react';
import { Trash2, Sparkles, BookOpen, Settings, ArrowLeft, Edit3, Save, X } from 'lucide-react';
import { GeminiService } from '../services/geminiService';
import { parseQuestion } from '../utils/questionParser';

interface Exercise {
  id: string;
  name: string;
  questions: Array<{
    question: string;
    answer: string;
    type: string;
  }>;
}

interface Props {
  questionFiles: Array<{id: string, name: string, content: string}>;
  onFilesChange: (files: Array<{id: string, name: string, content: string}>) => void;
  onBack: () => void;
}

export default function ParentMode({ questionFiles, onFilesChange, onBack }: Props) {
  const [apiKey, setApiKey] = useState('');
  const [savedApiKey, setSavedApiKey] = useState('');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [generatedContent, setGeneratedContent] = useState('');
  const [showGeneratedContent, setShowGeneratedContent] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');
  const [savedPrompt, setSavedPrompt] = useState('');

  // Sample prompts
  const samplePrompts = [
    'Tạo 20 bài tập so sánh hai số từ 1 đến 10 cho trẻ 5-6 tuổi',
    'Tạo 20 bài tập cộng trừ trong phạm vi 1-20 cho trẻ lớp 1',
    'Tạo 20 bài tập tìm số lớn nhất, nhỏ nhất trong 3-4 số từ 1-50',
    'Tạo 20 bài tập toán đơn giản phù hợp cho trẻ mầm non'
  ];

  useEffect(() => {
    const saved = localStorage.getItem('gemini_api_key');
    if (saved) {
      setSavedApiKey(saved);
      setApiKey(saved);
    }

    const savedPromptText = localStorage.getItem('saved_prompt');
    if (savedPromptText) {
      setSavedPrompt(savedPromptText);
      setPrompt(savedPromptText);
    }

    const savedExercises = localStorage.getItem('exercises');
    if (savedExercises) {
      setExercises(JSON.parse(savedExercises));
    }
  }, []);

  const saveApiKey = () => {
    if (apiKey.trim()) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      setSavedApiKey(apiKey.trim());
    }
  };

  const deleteApiKey = () => {
    localStorage.removeItem('gemini_api_key');
    setSavedApiKey('');
    setApiKey('');
  };

  const savePrompt = () => {
    if (prompt.trim()) {
      localStorage.setItem('saved_prompt', prompt.trim());
      setSavedPrompt(prompt.trim());
    }
  };

  const deletePrompt = () => {
    localStorage.removeItem('saved_prompt');
    setSavedPrompt('');
    setPrompt('');
  };

  const handleGenerateQuestions = async () => {
    if (!apiKey.trim()) {
      alert('Vui lòng nhập API key trước!');
      return;
    }

    if (!prompt.trim()) {
      alert('Vui lòng nhập prompt mô tả bài tập!');
      return;
    }

    setIsGenerating(true);
    try {
      const geminiService = new GeminiService(apiKey.trim());
      const rawContent = await geminiService.generateQuestions('custom', 'easy', 20, prompt);
      
      setGeneratedContent(rawContent);
      setEditedContent(rawContent);
      setShowGeneratedContent(true);
      setIsEditing(false);
    } catch (error) {
      console.error('Error generating questions:', error);
      alert('Có lỗi xảy ra khi tạo bài tập. Vui lòng kiểm tra API key và thử lại!');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveGeneratedContent = () => {
    const questions = parseQuestion(editedContent);
    
    if (questions && questions.length > 0) {
      const newFile = {
        id: Date.now().toString(),
        name: `Bài tập AI - ${new Date().toLocaleString('vi-VN')}`,
        content: editedContent
      };

      const updatedFiles = [...questionFiles, newFile];
      onFilesChange(updatedFiles);
      
      alert(`Đã lưu thành công ${questions.length} bài tập!`);
      setShowGeneratedContent(false);
      setPrompt('');
    } else {
      alert('Nội dung không hợp lệ. Vui lòng kiểm tra lại!');
    }
  };

  const cancelGenerated = () => {
    setShowGeneratedContent(false);
    setGeneratedContent('');
    setEditedContent('');
    setIsEditing(false);
  };

  const deleteExercise = (id: string) => {
    const updatedFiles = questionFiles.filter(file => file.id !== id);
    onFilesChange(updatedFiles);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-400 to-purple-500 p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay về trang chủ
          </button>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white">👨‍👩‍👧‍👦 Chế độ phụ huynh</h1>
            <p className="text-white/80">Quản lý bài tập cho bé</p>
          </div>
          
          <div className="w-32"></div> {/* Spacer for centering */}
        </div>

      {/* Header */}

      {/* API Key Section */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-500" />
          Cấu hình AI
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Google Gemini API Key
            </label>
            <div className="flex gap-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Nhập API key từ Google AI Studio"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                onClick={saveApiKey}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Lưu
              </button>
              {savedApiKey && (
                <button
                  onClick={deleteApiKey}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
            {savedApiKey && (
              <p className="text-sm text-green-600 mt-2">✓ API Key đã được lưu</p>
            )}
          </div>

          <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg">
            <p className="font-medium mb-1">Cách lấy API key:</p>
            <p>1. Truy cập <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-600 underline">Google AI Studio</a></p>
            <p>2. Tạo API key mới</p>
            <p>3. Copy và dán vào ô trên</p>
          </div>
        </div>
      </div>

      {/* AI Generator */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-500" />
          Tạo bài tập bằng AI
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mô tả bài tập muốn tạo:
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ví dụ: Tạo bài tập cộng trừ trong phạm vi 1-20 cho trẻ em lớp 1..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
             rows={10}
            />
            
            <div className="flex gap-2 mt-2">
              <button
                onClick={savePrompt}
                disabled={!prompt.trim()}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg transition-colors text-sm"
              >
                💾 Lưu prompt
              </button>
              
              {savedPrompt && (
                <button
                  onClick={deletePrompt}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors text-sm"
                >
                  🗑️ Xóa prompt đã lưu
                </button>
              )}
            </div>
            
            {savedPrompt && (
              <p className="text-sm text-green-600 mt-2">✓ Prompt đã được lưu</p>
            )}
          </div>

          <button
            onClick={handleGenerateQuestions}
            disabled={isGenerating || !apiKey.trim()}
            className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium flex items-center justify-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Đang tạo bài tập...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Tạo bài tập bằng AI
              </>
            )}
          </button>
        </div>
      </div>

        {/* Generated Content Modal */}
        {showGeneratedContent && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b">
                <h3 className="text-xl font-bold text-gray-800">📝 Nội dung AI tạo ra</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    {isEditing ? 'Xem trước' : 'Chỉnh sửa'}
                  </button>
                  <button
                    onClick={cancelGenerated}
                    className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6 overflow-y-auto max-h-96">
                {isEditing ? (
                  <textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    className="w-full h-80 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Chỉnh sửa nội dung bài tập..."
                  />
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-sm bg-gray-50 p-4 rounded-lg border">
                    {editedContent}
                  </pre>
                )}
              </div>
              
              <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
                <button
                  onClick={cancelGenerated}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={saveGeneratedContent}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Lưu bài tập
                </button>
              </div>
            </div>
          </div>
        )}

      {/* Exercise List */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-green-500" />
          Danh sách bài tập ({questionFiles.length})
        </h2>

        {questionFiles.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Chưa có bài tập nào</p>
            <p className="text-sm">Sử dụng AI để tạo bài tập đầu tiên!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {questionFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
              >
                <div>
                  <h3 className="font-medium text-gray-800">{file.name}</h3>
                  <p className="text-sm text-gray-600">
                    {parseQuestion(file.content).length} câu hỏi
                  </p>
                </div>
                <button
                  onClick={() => deleteExercise(file.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Xóa bài tập"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}