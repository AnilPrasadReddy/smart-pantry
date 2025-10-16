
export enum SkillLevel {
  Beginner = "Beginner",
  Intermediate = "Intermediate",
  Expert = "Expert",
}

export enum DietOption {
  None = "None",
  Vegan = "Vegan",
  Vegetarian = "Vegetarian",
  Keto = "Keto",
  GlutenFree = "Gluten-Free",
  Paleo = "Paleo",
}

export enum CuisineOption {
  Anything = "Anything",
  Italian = "Italian",
  Mexican = "Mexican",
  Indian = "Indian",
  Chinese = "Chinese",
  Japanese = "Japanese",
  Mediterranean = "Mediterranean",
  American = "American",
}

export interface Ingredient {
  id: string;
  name: string;
}

export interface RecipeIngredient {
  name: string;
  quantity: string;
}

export interface RecipeNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface RecipeSubstitution {
  original: string;
  substitute: string;
}

export interface RecipeAlternativeMethod {
  method: string;
  instructions: string;
}

export interface Recipe {
  recipeName: string;
  description: string;
  totalTime: string;
  servings: number;
  ingredients: RecipeIngredient[];
  instructions: string[];
  nutrition: RecipeNutrition;
  substitutions: RecipeSubstitution[];
  alternativeMethods: RecipeAlternativeMethod[];
}

export interface RecipeRequest {
  diet: DietOption;
  skillLevel: SkillLevel;
  cookingTime: number;
  cuisine: CuisineOption;
}

export interface FullRecipeRequest extends RecipeRequest {
  ingredients: Ingredient[];
}
