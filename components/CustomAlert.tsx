import React, { useEffect } from 'react';

interface CustomAlertProps {
  message: string;
  onClose: () => void;
}

export const CustomAlert: React.FC<CustomAlertProps> = ({ message, onClose }) => {
  useEffect(() => {
    // Fechar automaticamente após 5 segundos
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-card-dark border-2 border-white/20 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-300">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-3xl">🚀</span>
          </div>
          <div className="flex-1">
            <p className="text-white text-base leading-relaxed">
              {message}
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-background-dark rounded-lg font-semibold text-sm hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            Entendi!
          </button>
        </div>
      </div>
    </div>
  );
};
