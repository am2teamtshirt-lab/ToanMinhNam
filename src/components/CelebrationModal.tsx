import React, { useEffect, useState } from 'react';
import { Trophy, Star, RotateCcw, Home } from 'lucide-react';

interface Props {
  show: boolean;
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export default function CelebrationModal({ show, score, totalQuestions, onPlayAgain, onGoHome }: Props) {
  const [confetti, setConfetti] = useState<Array<{ id: number, left: number, animationDelay: number, color: string }>>([]);

  useEffect(() => {
    if (show) {
      const newConfetti = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        animationDelay: Math.random() * 3,
        color: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][Math.floor(Math.random() * 5)]
      }));
      setConfetti(newConfetti);
    }
  }, [show]);

  if (!show) return null;

  const percentage = Math.round((score / (totalQuestions * 10)) * 100);
  
  const getMessage = () => {
    if (percentage >= 90) return { text: "Xuất sắc! Bé thật tài giỏi! 🏆", emoji: "🎉" };
    if (percentage >= 70) return { text: "Tốt lắm! Bé đã làm rất tốt! 🌟", emoji: "👏" };
    if (percentage >= 50) return { text: "Khá tốt! Bé hãy cố gắng thêm nhé! 💪", emoji: "😊" };
    return { text: "Bé đã cố gắng rất tốt! Hãy thử lại nhé! 🌈", emoji: "💪" };
  };

  const message = getMessage();

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center animate-bounce-in shadow-2xl">
        {/* Confetti */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {confetti.map((item) => (
            <div
              key={item.id}
              className="absolute w-3 h-3 animate-fall"
              style={{
                left: `${item.left}%`,
                backgroundColor: item.color,
                animationDelay: `${item.animationDelay}s`,
                transform: 'rotate(45deg)'
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <div className="text-6xl mb-4 animate-pulse">{message.emoji}</div>
          
          <h2 className="text-3xl font-bold mb-4 text-purple-800" style={{fontFamily: 'Comic Neue, cursive'}}>
            Hoàn thành!
          </h2>
          
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Trophy className="text-yellow-500" size={32} />
              <span className="text-4xl font-bold text-purple-800">{score}</span>
              <span className="text-lg text-purple-600">/ {totalQuestions * 10}</span>
            </div>
            
            <div className="flex items-center justify-center space-x-1 mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={24}
                  className={`${
                    star <= Math.ceil(percentage / 20) 
                      ? 'text-yellow-400 fill-yellow-400' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <p className="text-lg text-purple-700">{percentage}% chính xác</p>
          </div>
          
          <p className="text-xl mb-6 text-purple-800 font-semibold">
            {message.text}
          </p>
          
          <div className="flex space-x-3">
            <button
              onClick={onPlayAgain}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <RotateCcw size={20} />
              <span>Chơi lại</span>
            </button>
            
            <button
              onClick={onGoHome}
              className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Home size={20} />
              <span>Về trang chủ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}