
import { useState, useEffect, useCallback } from 'react';
import { Ingredient } from '../types';

const PANTRY_STORAGE_KEY = 'chefmate_pantry';

export const usePantry = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  useEffect(() => {
    try {
      const storedIngredients = localStorage.getItem(PANTRY_STORAGE_KEY);
      if (storedIngredients) {
        setIngredients(JSON.parse(storedIngredients));
      }
    } catch (error) {
      console.error("Failed to load ingredients from local storage:", error);
    }
  }, []);

  const saveIngredients = (newIngredients: Ingredient[]) => {
    try {
      setIngredients(newIngredients);
      localStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(newIngredients));
    } catch (error) {
      console.error("Failed to save ingredients to local storage:", error);
    }
  };

  const addIngredient = useCallback((name: string) => {
    if (name.trim() === '') return;
    const newIngredient: Ingredient = { id: Date.now().toString(), name: name.trim() };
    saveIngredients([...ingredients, newIngredient]);
  }, [ingredients]);

  const removeIngredient = useCallback((id: string) => {
    const newIngredients = ingredients.filter(ing => ing.id !== id);
    saveIngredients(newIngredients);
  }, [ingredients]);

  const clearPantry = useCallback(() => {
    saveIngredients([]);
  }, []);

  return { ingredients, addIngredient, removeIngredient, clearPantry };
};
