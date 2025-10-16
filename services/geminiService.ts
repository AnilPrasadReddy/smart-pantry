import { GoogleGenAI, Type } from "@google/genai";
import { FullRecipeRequest, Recipe } from '../types';

if (!process.env.API_KEY) {
  console.warn(
    `Gemini API key not found. Please set the API_KEY environment variable.`
  );
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        recipeName: { type: Type.STRING, description: "The name of the recipe." },
        description: { type: Type.STRING, description: "A short, enticing description of the dish." },
        totalTime: { type: Type.STRING, description: "Total preparation and cooking time, e.g., '45 minutes'." },
        servings: { type: Type.INTEGER, description: "Number of people this recipe serves." },
        ingredients: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    quantity: { type: Type.STRING },
                },
                required: ["name", "quantity"]
            },
        },
        instructions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Step-by-step cooking instructions."
        },
        nutrition: {
            type: Type.OBJECT,
            properties: {
                calories: { type: Type.STRING },
                protein: { type: Type.STRING },
                carbs: { type: Type.STRING },
                fat: { type: Type.STRING },
            },
            required: ["calories", "protein", "carbs", "fat"]
        },
        substitutions: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    original: { type: Type.STRING },
                    substitute: { type: Type.STRING },
                },
                required: ["original", "substitute"]
            },
            description: "Suggestions for ingredient substitutions."
        },
        alternativeMethods: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    method: { type: Type.STRING, description: "e.g., 'Air Fryer', 'Microwave'" },
                    instructions: { type: Type.STRING },
                },
                required: ["method", "instructions"]
            },
            description: "Alternative ways to cook the dish."
        },
    },
    required: ["recipeName", "description", "totalTime", "servings", "ingredients", "instructions", "nutrition"]
};


export const generateRecipe = async (request: FullRecipeRequest): Promise<Recipe> => {
  const ingredientList = request.ingredients.map(i => i.name).join(', ');

  const prompt = `
    You are ChefMate, an expert AI chef. Your goal is to generate a creative and delicious recipe.

    Please create a recipe based on the following criteria:
    - **Available Ingredients:** ${ingredientList}
    - **Dietary Preference:** ${request.diet}
    - **Maximum Cooking Time:** ${request.cookingTime} minutes
    - **My Cooking Skill Level:** ${request.skillLevel}
    - **Cuisine Type/Mood:** ${request.cuisine}

    Use the available ingredients as the primary components of the recipe. You can assume common pantry staples like salt, pepper, oil, and water are available. If crucial ingredients are missing, suggest common substitutions if possible.

    The response must be a valid JSON object that strictly adheres to the provided schema.
  `;
  
  try {
    const response = await ai.models.generateContent({
        // FIX: Use the recommended model for complex text tasks.
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: recipeSchema,
        },
    });

    const jsonText = response.text.trim();
    const recipeData = JSON.parse(jsonText);

    // Basic validation to ensure the parsed object looks like a recipe
    if (!recipeData.recipeName || !Array.isArray(recipeData.instructions)) {
        throw new Error("Received an invalid recipe format from the AI.");
    }
    
    return recipeData as Recipe;

  } catch (error) {
    console.error("Error generating recipe:", error);
    if (error instanceof Error && error.message.includes("400")) {
        throw new Error("API key not valid. Please check your API key.");
    }
    throw new Error("Failed to communicate with the recipe AI. Please try again later.");
  }
};