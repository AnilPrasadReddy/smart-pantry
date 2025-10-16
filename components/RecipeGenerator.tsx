
import React, { useState } from 'react';
import { RecipeRequest, DietOption, SkillLevel, CuisineOption } from '../types';
import { DIET_OPTIONS, SKILL_LEVELS, CUISINE_OPTIONS } from '../constants';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './ui/Card';
import { Label } from './ui/Label';
import { Select } from './ui/Select';
import { Slider } from './ui/Slider';
import { SparklesIcon } from './icons/LucideIcons';

interface RecipeGeneratorProps {
  onGenerate: (request: RecipeRequest) => void;
  isLoading: boolean;
}

export const RecipeGenerator: React.FC<RecipeGeneratorProps> = ({ onGenerate, isLoading }) => {
  const [diet, setDiet] = useState<DietOption>(DietOption.None);
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.Beginner);
  const [cookingTime, setCookingTime] = useState(30);
  const [cuisine, setCuisine] = useState<CuisineOption>(CuisineOption.Anything);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ diet, skillLevel, cookingTime, cuisine });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>Craft Your Meal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="diet">Dietary Preference</Label>
            <Select id="diet" value={diet} onChange={e => setDiet(e.target.value as DietOption)}>
              {DIET_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="skill">Cooking Skill</Label>
            <Select id="skill" value={skillLevel} onChange={e => setSkillLevel(e.target.value as SkillLevel)}>
              {SKILL_LEVELS.map(level => <option key={level} value={level}>{level}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="cuisine">Cuisine / Mood</Label>
            <Select id="cuisine" value={cuisine} onChange={e => setCuisine(e.target.value as CuisineOption)}>
              {CUISINE_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="time">Max Cooking Time: {cookingTime} mins</Label>
            <Slider
              id="time"
              min={10}
              max={120}
              step={5}
              value={cookingTime}
              onValueChange={setCookingTime}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full">
            <SparklesIcon className="w-5 h-5 mr-2" />
            {isLoading ? 'Generating...' : 'Generate Recipe'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};
