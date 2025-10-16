
import React, { useState } from 'react';
import { Ingredient } from '../types';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';
import { Trash2Icon, PlusCircleIcon } from './icons/LucideIcons';

interface PantryProps {
  ingredients: Ingredient[];
  onAddIngredient: (name: string) => void;
  onRemoveIngredient: (id: string) => void;
  onClearPantry: () => void;
}

export const Pantry: React.FC<PantryProps> = ({ ingredients, onAddIngredient, onRemoveIngredient, onClearPantry }) => {
  const [newIngredient, setNewIngredient] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newIngredient.trim()) {
      onAddIngredient(newIngredient);
      setNewIngredient('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Virtual Pantry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAdd} className="flex space-x-2 mb-4">
          <input
            type="text"
            value={newIngredient}
            onChange={(e) => setNewIngredient(e.target.value)}
            placeholder="Add an ingredient..."
            className="flex-grow bg-cream-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <Button type="submit" size="icon" aria-label="Add Ingredient">
            <PlusCircleIcon className="w-5 h-5" />
          </Button>
        </form>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
          {ingredients.length > 0 ? (
            ingredients.map(ing => (
              <div key={ing.id} className="flex items-center justify-between bg-cream-100 dark:bg-gray-700 p-2 rounded-md animate-fade-in">
                <span className="text-gray-700 dark:text-gray-300">{ing.name}</span>
                <button 
                  onClick={() => onRemoveIngredient(ing.id)} 
                  className="text-gray-400 hover:text-red-500 transition-colors"
                  aria-label={`Remove ${ing.name}`}
                >
                  <Trash2Icon className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-4">Your pantry is empty.</p>
          )}
        </div>
      </CardContent>
      {ingredients.length > 0 && (
        <CardFooter>
           <Button variant="outline" size="sm" onClick={onClearPantry} className="w-full">
            Clear Pantry
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};
