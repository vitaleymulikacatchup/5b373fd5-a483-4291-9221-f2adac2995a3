import React from 'react';
import { X } from 'lucide-react';

const CookieModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 modal-content relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="text-center mb-6">
          <img 
            src="/images/starbucks-logo.png" 
            alt="Starbucks" 
            className="h-12 w-12 mx-auto mb-4"
          />
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Налаштування файлів cookie
          </h2>
        </div>
        
        <p className="text-sm text-gray-600 mb-6 leading-relaxed">
          Ми використовуємо файли cookie та подібні технології для покращення вашого досвіду, персоналізації контенту та реклами, а також для аналізу нашого трафіку. Натискаючи "Прийняти все", ви погоджуєтесь на використання файлів cookie.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            onClick={onClose}
            className="flex-1 bg-starbucks-green text-white py-3 px-6 rounded-full font-semibold hover:bg-starbucks-light-green transition-colors"
          >
            Прийняти все
          </button>
          <button 
            onClick={onClose}
            className="flex-1 border-2 border-starbucks-green text-starbucks-green py-3 px-6 rounded-full font-semibold hover:bg-starbucks-green hover:text-white transition-colors"
          >
            Налаштувати
          </button>
        </div>
        
        <p className="text-xs text-gray-500 mt-4 text-center">
          Ви можете змінити свої налаштування в будь-який час в налаштуваннях cookie.
        </p>
      </div>
    </div>
  );
};

export default CookieModal;