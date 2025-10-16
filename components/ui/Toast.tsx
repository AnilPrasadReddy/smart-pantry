
import React, { useEffect } from 'react';
import { XCircleIcon } from '../icons/LucideIcons';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [onDismiss]);

  const bgColor = {
    error: 'bg-red-500',
    success: 'bg-green-500',
    info: 'bg-blue-500',
  }[type];

  return (
    <div className={`fixed top-20 right-5 z-50 p-4 rounded-md text-white shadow-lg flex items-center animate-fade-in-down ${bgColor}`}>
      <XCircleIcon className="w-6 h-6 mr-3" />
      <p>{message}</p>
      <button onClick={onDismiss} className="ml-4 p-1 rounded-full hover:bg-black/10">
        &times;
      </button>
    </div>
  );
};
