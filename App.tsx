
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Pantry } from './components/Pantry';
import { RecipeGenerator } from './components/RecipeGenerator';
import { RecipeDisplay } from './components/RecipeDisplay';
import { Welcome } from './components/Welcome';
import { Recipe, RecipeRequest } from './types';
import { generateRecipe } from './services/geminiService';
import { usePantry } from './hooks/usePantry';
import { Toast } from './components/ui/Toast';
import { LoaderIcon } from './components/icons/LucideIcons';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { ingredients, addIngredient, removeIngredient, clearPantry } = usePantry();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleGenerateRecipe = useCallback(async (request: RecipeRequest) => {
    if (ingredients.length === 0) {
      setError("Your pantry is empty! Please add some ingredients first.");
      return;
    }

    setIsLoading(true);
    setRecipe(null);
    setError(null);

    try {
      const generatedRecipe = await generateRecipe({ ...request, ingredients });
      setRecipe(generatedRecipe);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
      if (errorMessage.includes('API key not valid')) {
         setError("Could not generate recipe. The Gemini API key is missing or invalid.");
      } else {
         setError(`Failed to generate recipe: ${errorMessage}`);
      }
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  const handleClearRecipe = () => {
    setRecipe(null);
  };
  
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto p-4 md:p-8">
        {error && <Toast message={error} type="error" onDismiss={() => setError(null)} />}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-8">
            <Pantry 
              ingredients={ingredients} 
              onAddIngredient={addIngredient} 
              onRemoveIngredient={removeIngredient} 
              onClearPantry={clearPantry}
            />
            <RecipeGenerator onGenerate={handleGenerateRecipe} isLoading={isLoading} />
          </div>

          <div className="lg:col-span-2">
            {isLoading && (
              <div className="flex flex-col items-center justify-center h-full min-h-[500px] bg-white dark:bg-gray-800/50 rounded-2xl p-8 shadow-md">
                <LoaderIcon className="w-16 h-16 animate-spin text-orange-500" />
                <p className="mt-4 text-lg font-medium">ChefMate is thinking...</p>
                <p className="text-gray-500 dark:text-gray-400">Crafting a delicious recipe for you!</p>
              </div>
            )}

            {!isLoading && recipe && (
              <RecipeDisplay recipe={recipe} onClear={handleClearRecipe} />
            )}

            {!isLoading && !recipe && (
              <Welcome />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
