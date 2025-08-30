import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, Trophy, SkipForward } from 'lucide-react';
import VirtualKeyboard from './VirtualKeyboard';
import CelebrationModal from './CelebrationModal';
import { parseQuestion, Question } from '../utils/questionParser';

interface Props {
  questionFiles: Array<{id: string, name: string, content: string}>;
  onBack: () => void;
}

const encouragements = [
  "Tuyệt vời! 🎉", "Giỏi quá! 🌟", "Chính xác! ✨", "Xuất sắc! 🏆", 
  "Tốt lắm! 👏", "Siêu đỉnh! 🚀", "Hoàn hảo! 💫", "Thông minh quá! 🧠"
];

export default function StudentMode({ questionFiles, onBack }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [encouragement, setEncouragement] = useState('');
  const [showHint, setShowHint] = useState(false);

  const playSound = (type: 'correct' | 'incorrect') => {
    try {
      const audio = new Audio(type === 'correct' ? '/dung.mp3' : '/sai.mp3');
      audio.volume = 0.5;
      audio.play().catch(console.error);
    } catch (error) {
      console.error('Audio playback error:', error);
    }
  };

  useEffect(() => {
    if (questionFiles.length > 0) {
      // Random select a file
      const randomFile = questionFiles[Math.floor(Math.random() * questionFiles.length)];
      const parsedQuestions = parseQuestion(randomFile.content);
      setQuestions(parsedQuestions);
    }
  }, [questionFiles]);

  const handleAnswer = () => {
    if (!questions[currentIndex] || !userAnswer.trim()) return;

    const currentQuestion = questions[currentIndex];
    const userNum = parseFloat(userAnswer.replace(',', '.'));
    let correct = false;

    if (currentQuestion.type === 'comparison') {
      correct = userAnswer.trim() === currentQuestion.answer;
    } else {
      correct = Math.abs(userNum - parseFloat(currentQuestion.answer)) < 0.001;
    }

    if (correct) {
      setScore(score + 10);
      setIsCorrect(true);
      playSound('correct');
      setEncouragement(encouragements[Math.floor(Math.random() * encouragements.length)]);
      setTimeout(() => {
        nextQuestion();
      }, 2000);
    } else {
      setIsCorrect(false);
      playSound('incorrect');
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setUserAnswer(''); // Clear input when wrong
      
      if (newAttempts >= 2) {
        // Show hint after 2 wrong attempts
        setShowHint(true);
      } else {
        setShowHint(false);
      }
    }
  };

  const skipQuestion = () => {
    nextQuestion();
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setUserAnswer('');
      setIsCorrect(null);
      setAttempts(0);
      setShowHint(false);
    } else {
      setShowCelebration(true);
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setScore(0);
    setUserAnswer('');
    setIsCorrect(null);
    setAttempts(0);
    setShowHint(false);
    setShowCelebration(false);
    
    if (questionFiles.length > 0) {
      const randomFile = questionFiles[Math.floor(Math.random() * questionFiles.length)];
      const parsedQuestions = parseQuestion(randomFile.content);
      setQuestions(parsedQuestions);
    }
  };

  const getQuestionTitle = (question: Question): string => {
    return question.question;
  };

  if (questionFiles.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="bg-white/90 rounded-3xl p-8 text-center max-w-md">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold mb-4" style={{fontFamily: 'Comic Neue, cursive'}}>
            Chưa có bài tập nào!
          </h2>
          <p className="text-gray-600 mb-6">
            Hãy nhờ ba mẹ thêm file bài tập vào nhé!
          </p>
          <button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl"
          >
            <ArrowLeft className="inline mr-2" size={20} />
            Về trang chủ
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-2xl animate-spin">🔄 Đang tải bài tập...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onBack}
            className="bg-white/20 hover:bg-white/30 text-white rounded-xl p-3 backdrop-blur-sm transition-all duration-300"
          >
            <ArrowLeft size={24} />
          </button>
          
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center space-x-2">
              <Star className="text-yellow-300" size={20} />
              <span className="text-white font-bold">{score}</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-white font-bold">
              {currentIndex + 1}/{questions.length}
            </div>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 mb-6 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4" style={{fontFamily: 'Comic Neue, cursive'}}>
              {getQuestionTitle(currentQuestion)}
            </h2>
            
            <div className={`text-4xl font-bold mb-6 p-6 rounded-2xl transition-all duration-300 ${
              isCorrect === true ? 'bg-green-100 text-green-800 animate-bounce' :
              isCorrect === false ? 'bg-red-100 text-red-800 animate-shake' :
              'bg-blue-50 text-blue-800'
            }`}>
              {currentQuestion.display}
            </div>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-3">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className={`text-center text-2xl font-bold border-4 rounded-xl p-4 w-32 transition-all duration-300 ${
                  isCorrect === true ? 'border-green-500 bg-green-50' :
                  isCorrect === false ? 'border-red-500 bg-red-50' :
                  'border-blue-500 focus:border-blue-600'
                }`}
                placeholder="?"
                readOnly
              />
              
              <button
                onClick={handleAnswer}
                disabled={!userAnswer.trim()}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-xl transform hover:scale-105 transition-all duration-300 disabled:cursor-not-allowed"
              >
                Kiểm tra
              </button>
              
              <button
                onClick={skipQuestion}
                className="bg-gradient-to-r from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 text-white font-bold py-4 px-6 rounded-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <SkipForward size={20} />
                <span>Bỏ qua</span>
              </button>
            </div>

            {isCorrect === true && (
              <div className="text-green-600 text-xl font-bold animate-bounce">
                {encouragement}
              </div>
            )}

            {isCorrect === false && (
              <div className="text-red-600 text-lg font-bold animate-shake">
                Sai rồi! Hãy thử lại nhé! 😊
              </div>
            )}
          </div>
        </div>

        {showHint && (
          <div className="bg-yellow-100 border-2 border-yellow-400 rounded-xl p-4 animate-bounce-in">
            <p className="text-yellow-800 font-bold text-lg text-center">💡 Gợi ý đáp án:</p>
            <p className="text-yellow-900 text-3xl font-bold mt-2 text-center">{currentQuestion.answer}</p>
          </div>
        )}

        <VirtualKeyboard
          onKeyPress={(key) => {
            if (key === 'backspace') {
              setUserAnswer(userAnswer.slice(0, -1));
            } else if (key === 'clear') {
              setUserAnswer('');
            } else {
              setUserAnswer(userAnswer + key);
            }
          }}
        />

        <CelebrationModal
          show={showCelebration}
          score={score}
          totalQuestions={questions.length}
          onPlayAgain={resetGame}
          onGoHome={onBack}
        />
      </div>
    </div>
  );
}