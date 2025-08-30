import React, { useState, useEffect } from 'react';
import { Settings, BookOpen, HelpCircle } from 'lucide-react';
import StudentMode from './components/StudentMode';
import ParentMode from './components/ParentMode';
import Tutorial from './components/Tutorial';

function App() {
  const [mode, setMode] = useState<'select' | 'student' | 'parent' | 'tutorial'>('select');
  const [questionFiles, setQuestionFiles] = useState<Array<{id: string, name: string, content: string}>>([]);

  useEffect(() => {
    // Load saved files from localStorage
    const savedFiles = localStorage.getItem('minh-nam-question-files');
    if (savedFiles) {
      setQuestionFiles(JSON.parse(savedFiles));
    }
  }, []);

  const saveFiles = (files: Array<{id: string, name: string, content: string}>) => {
    setQuestionFiles(files);
    localStorage.setItem('minh-nam-question-files', JSON.stringify(files));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400">
      {mode === 'select' && (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
          <div className="text-center mb-12 animate-bounce">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 drop-shadow-lg" style={{fontFamily: 'Comic Neue, cursive'}}>
              🧮 Toán Minh Nấm 🌈
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8">Học toán vui vẻ cùng bé!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
            <button
              onClick={() => setMode('student')}
              className="group bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl"
            >
              <div className="flex flex-col items-center space-y-4">
                <BookOpen size={64} className="group-hover:animate-spin" />
                <h2 className="text-3xl font-bold" style={{fontFamily: 'Comic Neue, cursive'}}>Chế độ học bé</h2>
                <p className="text-lg opacity-90">Làm bài tập toán vui vẻ</p>
              </div>
            </button>
            
            <button
              onClick={() => setMode('parent')}
              className="group bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl"
            >
              <div className="flex flex-col items-center space-y-4">
                <Settings size={64} className="group-hover:animate-pulse" />
                <h2 className="text-3xl font-bold" style={{fontFamily: 'Comic Neue, cursive'}}>Chế độ phụ huynh</h2>
                <p className="text-lg opacity-90">Quản lý ngân hàng câu hỏi</p>
              </div>
            </button>
            
            <button
              onClick={() => setMode('tutorial')}
              className="group bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-3xl"
            >
              <div className="flex flex-col items-center space-y-4">
                <HelpCircle size={64} className="group-hover:animate-bounce" />
                <h2 className="text-3xl font-bold" style={{fontFamily: 'Comic Neue, cursive'}}>Hướng dẫn</h2>
                <p className="text-lg opacity-90">Cách sử dụng phần mềm</p>
              </div>
            </button>
            
          </div>
        </div>
      )}
      
      {mode === 'student' && (
        <StudentMode 
          questionFiles={questionFiles} 
          onBack={() => setMode('select')} 
        />
      )}
      
      {mode === 'parent' && (
        <ParentMode 
          questionFiles={questionFiles}
          onFilesChange={saveFiles}
          onBack={() => setMode('select')} 
        />
      )}
      
      {mode === 'tutorial' && (
        <Tutorial onBack={() => setMode('select')} />
      )}
    </div>
  );
}

export default App;