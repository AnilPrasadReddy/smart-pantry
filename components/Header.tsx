
import React from 'react';
import { ChefHatIcon, MoonIcon, SunIcon } from './icons/LucideIcons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md sticky top-0 z-10 shadow-sm">
      <div className="container mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <ChefHatIcon className="w-8 h-8 text-orange-500" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
            Chef<span className="text-orange-500">Mate</span>
          </h1>
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};
