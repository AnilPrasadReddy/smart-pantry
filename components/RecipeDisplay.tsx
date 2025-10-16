
import React, { useState, useCallback } from 'react';
import { Recipe } from '../types';
import { useSpeech } from '../hooks/useSpeech';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { XIcon, Volume2Icon, MicIcon, SquareIcon } from './icons/LucideIcons';

interface RecipeDisplayProps {
  recipe: Recipe;
  onClear: () => void;
}

export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, onClear }) => {
  const [currentStep, setCurrentStep] = useState<number | null>(null);

  const handleTranscript = useCallback((transcript: string) => {
    console.log('Voice command:', transcript);
    const command = transcript.toLowerCase();
    if (command.includes('next')) {
      setCurrentStep(prev => (prev === null ? 0 : Math.min(prev + 1, recipe.instructions.length - 1)));
    } else if (command.includes('previous') || command.includes('back')) {
      setCurrentStep(prev => (prev === null ? 0 : Math.max(prev - 1, 0)));
    } else if (command.includes('repeat')) {
      // No change to currentStep, just re-speak
    } else if (command.includes('stop')) {
        stopSpeaking();
        setCurrentStep(null);
    }
  }, [recipe.instructions.length]);

  const { isListening, isSpeaking, startListening, stopSpeaking, speak } = useSpeech(handleTranscript);

  React.useEffect(() => {
    if (currentStep !== null) {
      speak(recipe.instructions[currentStep], () => {
          if (currentStep < recipe.instructions.length - 1) {
              // Not advancing automatically to avoid being too aggressive
          } else {
              speak("You've completed all the steps. Enjoy your meal!");
              setCurrentStep(null);
          }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const toggleCookingMode = (step: number) => {
      if(isSpeaking && currentStep === step) {
          stopSpeaking();
          setCurrentStep(null);
      } else {
          setCurrentStep(step);
      }
  }

  return (
    <Card className="relative animate-fade-in-up">
      <button onClick={onClear} className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
        <XIcon className="w-6 h-6" />
      </button>
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-orange-600 dark:text-orange-400 pr-8">{recipe.recipeName}</CardTitle>
        <p className="text-gray-600 dark:text-gray-400">{recipe.description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
            <Badge>{recipe.totalTime}</Badge>
            <Badge>{recipe.servings} Servings</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
          <ul className="list-disc list-inside space-y-1 pl-2">
            {recipe.ingredients.map((ing, i) => <li key={i}>{ing.quantity} {ing.name}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Instructions</h3>
          <div className="space-y-4">
            {recipe.instructions.map((step, i) => (
              <div key={i} className={`flex items-start space-x-3 p-3 rounded-lg transition-all ${currentStep === i ? 'bg-orange-100 dark:bg-orange-500/20' : ''}`}>
                <div className="flex-shrink-0 bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">{i + 1}</div>
                <p className="flex-grow pt-1">{step}</p>
                 <button onClick={() => toggleCookingMode(i)} className="flex-shrink-0 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
                    <Volume2Icon className={`w-5 h-5 ${currentStep === i && isSpeaking ? 'text-orange-500' : ''}`} />
                 </button>
              </div>
            ))}
          </div>
        </div>
        
        {isSpeaking && currentStep !== null && (
            <div className="fixed bottom-4 right-4 lg:bottom-8 lg:right-8 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-2xl flex items-center space-x-4 animate-fade-in-up">
                <p className="text-lg font-medium">Cooking Mode Active</p>
                <Button onClick={stopSpeaking} variant="destructive" size="icon"><SquareIcon className="w-5 h-5" /></Button>
                <Button onClick={startListening} variant="secondary" size="icon" disabled={isListening} className={isListening ? 'animate-pulse' : ''}><MicIcon className="w-5 h-5"/></Button>
            </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div>
              <h3 className="text-xl font-semibold mb-2">Nutrition Facts</h3>
              <p>Calories: {recipe.nutrition.calories}</p>
              <p>Protein: {recipe.nutrition.protein}</p>
              <p>Carbs: {recipe.nutrition.carbs}</p>
              <p>Fat: {recipe.nutrition.fat}</p>
            </div>
             {recipe.substitutions && recipe.substitutions.length > 0 && (
                <div>
                    <h3 className="text-xl font-semibold mb-2">Substitutions</h3>
                    <ul className="list-disc list-inside space-y-1">
                        {recipe.substitutions.map((sub, i) => <li key={i}><b>{sub.original}:</b> {sub.substitute}</li>)}
                    </ul>
                </div>
            )}
            {recipe.alternativeMethods && recipe.alternativeMethods.length > 0 && (
                <div>
                    <h3 className="text-xl font-semibold mb-2">Alternative Methods</h3>
                     {recipe.alternativeMethods.map((alt, i) => (
                        <div key={i}>
                            <h4 className="font-semibold">{alt.method}</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{alt.instructions}</p>
                        </div>
                     ))}
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
};
