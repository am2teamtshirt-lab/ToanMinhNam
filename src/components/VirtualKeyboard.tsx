import React from 'react';
import { Delete } from 'lucide-react';

interface Props {
  onKeyPress: (key: string) => void;
}

export default function VirtualKeyboard({ onKeyPress }: Props) {
  const numberKeys = [
    ['1', '2', '3', '4', '5'],
    ['6', '7', '8', '9', '0']
  ];
  
  const symbolKeys = [
    ['<', '>', '=', ',']
  ];

  const handleKeyPress = (key: string) => {
    onKeyPress(key);
  };

  return (
    <div className="mt-6 bg-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-2xl">
      <h3 className="text-xl font-bold text-center mb-4">🎹 Bàn phím số</h3>
        
      <div className="space-y-3">
        {numberKeys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center space-x-3">
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className="bg-gradient-to-b from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 active:scale-95 text-white font-bold text-xl rounded-xl h-12 w-12 flex items-center justify-center shadow-lg transform transition-all duration-150 hover:shadow-xl"
              >
                {key}
              </button>
            ))}
          </div>
        ))}
          
        {symbolKeys.map((row, rowIndex) => (
          <div key={`symbol-${rowIndex}`} className="flex justify-center space-x-3">
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className="bg-gradient-to-b from-purple-400 to-purple-500 hover:from-purple-500 hover:to-purple-600 active:scale-95 text-white font-bold text-xl rounded-xl h-12 w-12 flex items-center justify-center shadow-lg transform transition-all duration-150 hover:shadow-xl"
              >
                {key}
              </button>
            ))}
          </div>
        ))}
          
        <div className="flex justify-center space-x-3 pt-2">
          <button
            onClick={() => handleKeyPress('backspace')}
            className="bg-gradient-to-b from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 active:scale-95 text-white font-bold rounded-xl h-12 px-4 flex items-center justify-center shadow-lg transform transition-all duration-150 hover:shadow-xl"
          >
            <Delete size={20} />
          </button>
          <button
            onClick={() => handleKeyPress('clear')}
            className="bg-gradient-to-b from-gray-400 to-gray-500 hover:from-gray-500 hover:to-gray-600 active:scale-95 text-white font-bold rounded-xl h-12 px-4 flex items-center justify-center shadow-lg transform transition-all duration-150 hover:shadow-xl"
          >
            Xóa hết
          </button>
        </div>
      </div>
    </div>
  );
}