import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TutorialProps {
  onBack: () => void;
}

export default function Tutorial({ onBack }: TutorialProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-400 to-purple-500 p-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
          Quay lại
        </button>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            🎓 Hướng dẫn sử dụng
          </h1>

          <div className="space-y-8">
            {/* Phần dành cho phụ huynh */}
            <section>
              <h2 className="text-2xl font-semibold text-purple-600 mb-4 flex items-center gap-2">
                👨‍👩‍👧‍👦 Dành cho phụ huynh
              </h2>
              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-800 mb-3">🤖 Tạo bài tập bằng AI:</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Lấy API key miễn phí tại <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-600 underline">Google AI Studio</a></li>
                  <li>Nhập API key vào ô và nhấn "Lưu" (chương trình sẽ tự động lưu cho lần sau)</li>
                  <li>Nhập prompt mô tả bài tập muốn tạo vào ô lớn (10 dòng)</li>
                  <li>Có thể nhấn "💾 Lưu prompt" để lưu prompt thường dùng</li>
                  <li>Nhấn "Tạo bài tập bằng AI" để AI tạo 20 bài tập</li>
                  <li>Xem nội dung AI tạo ra, có thể chỉnh sửa nếu cần</li>
                  <li>Nhấn "Lưu bài tập" để thêm vào danh sách</li>
                </ol>
                
                <div className="mt-4 p-4 bg-yellow-100 rounded-lg">
                  <h4 className="font-semibold text-yellow-800 mb-2">💡 Ví dụ prompt:</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• "Tạo 20 bài tập so sánh hai số từ 1 đến 10 cho trẻ 5-6 tuổi"</li>
                    <li>• "Tạo 20 bài tập cộng trừ trong phạm vi 1-20 cho trẻ lớp 1"</li>
                    <li>• "Tạo 20 bài tập điền số thích hợp dạng 3 &lt; ... &lt; 7"</li>
                    <li>• "Tạo 20 bài tập toán đơn giản phù hợp cho trẻ mầm non"</li>
                  </ul>
                </div>
                
                <div className="mt-4 p-4 bg-green-100 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">📝 Quản lý bài tập:</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Xem danh sách tất cả bài tập đã tạo</li>
                    <li>• Mỗi bài tập hiển thị số câu hỏi</li>
                    <li>• Có thể xóa bài tập không cần thiết</li>
                    <li>• Bài tập được lưu tự động trong trình duyệt</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Phần dành cho trẻ em */}
            <section>
              <h2 className="text-2xl font-semibold text-blue-600 mb-4 flex items-center gap-2">
                👶 Dành cho bé
              </h2>
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-800 mb-3">🎮 Cách chơi:</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                  <li>Đọc câu hỏi trên màn hình</li>
                  <li>Sử dụng bàn phím số để nhập đáp án</li>
                  <li>Nhấn "Kiểm tra" để xem kết quả hoặc "Bỏ qua" để chuyển câu khác</li>
                  <li>Nếu đúng sẽ có âm thanh vui, sai sẽ có âm thanh buồn</li>
                  <li>Sau 2 lần sai, sẽ có gợi ý đáp án</li>
                </ol>

                <div className="mt-4 p-4 bg-green-100 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">🎯 Mẹo học tập:</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Đọc kỹ đề bài trước khi trả lời</li>
                    <li>• Không vội vàng, suy nghĩ cẩn thận</li>
                    <li>• Nếu không biết, có thể bỏ qua và quay lại sau</li>
                    <li>• Học từ gợi ý khi trả lời sai</li>
                  </ul>
                </div>
                
                <div className="mt-4 p-4 bg-blue-100 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">📚 Dạng bài tập:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• <strong>So sánh:</strong> Viết dấu &lt;, &gt;, = (4 ... 6)</li>
                    <li>• <strong>Điền số:</strong> Tìm số ở giữa (3 &lt; ... &lt; 7)</li>
                    <li>• <strong>Cộng trừ:</strong> Tính kết quả (5 + 2 = ...)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Tính năng đặc biệt */}
            <section>
              <h2 className="text-2xl font-semibold text-green-600 mb-4 flex items-center gap-2">
                ✨ Tính năng đặc biệt
              </h2>
              <div className="bg-green-50 rounded-lg p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">🎵 Âm thanh phản hồi</h4>
                    <p className="text-sm text-gray-600">Âm thanh vui khi đúng, buồn khi sai để tạo động lực học tập</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">💡 Gợi ý thông minh</h4>
                    <p className="text-sm text-gray-600">Hiển thị gợi ý sau 2 lần trả lời sai để hỗ trợ học tập</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">🤖 AI tạo bài tập</h4>
                    <p className="text-sm text-gray-600">Tự động tạo bài tập theo yêu cầu, có thể chỉnh sửa trước khi lưu</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">⌨️ Bàn phím ảo</h4>
                    <p className="text-sm text-gray-600">Bàn phím số tiện lợi, thân thiện với trẻ em</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">💾 Lưu prompt</h4>
                    <p className="text-sm text-gray-600">Lưu prompt thường dùng để tái sử dụng dễ dàng</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">📱 Responsive</h4>
                    <p className="text-sm text-gray-600">Hoạt động tốt trên máy tính, tablet và điện thoại</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}