
import React from 'react';
import { ChefHatIcon } from './icons/LucideIcons';

export const Welcome: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-white dark:bg-gray-800/50 rounded-2xl p-8 text-center shadow-md">
            <ChefHatIcon className="w-24 h-24 text-orange-400 mb-4" />
            <h2 className="text-3xl font-bold mb-2">Welcome to ChefMate!</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
                Your smart kitchen companion.
            </p>
            <div className="mt-8 text-left bg-cream-100 dark:bg-gray-700/50 p-6 rounded-lg">
                <h3 className="font-semibold text-lg mb-2">How to get started:</h3>
                <ol className="list-decimal list-inside space-y-2">
                    <li>Add ingredients you have on hand to your <span className="font-semibold text-orange-500">Virtual Pantry</span>.</li>
                    <li>Set your preferences like diet, skill level, and cooking time.</li>
                    <li>Click <span className="font-semibold text-orange-500">"Generate Recipe"</span> and let the magic happen!</li>
                </ol>
            </div>
        </div>
    );
};
