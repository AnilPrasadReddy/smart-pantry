
import { DietOption, SkillLevel, CuisineOption } from "./types";

export const DIET_OPTIONS: DietOption[] = [
  DietOption.None,
  DietOption.Vegan,
  DietOption.Vegetarian,
  DietOption.Keto,
  DietOption.GlutenFree,
  DietOption.Paleo,
];

export const SKILL_LEVELS: SkillLevel[] = [
  SkillLevel.Beginner,
  SkillLevel.Intermediate,
  SkillLevel.Expert,
];

export const CUISINE_OPTIONS: CuisineOption[] = [
  CuisineOption.Anything,
  CuisineOption.Italian,
  CuisineOption.Mexican,
  CuisineOption.Indian,
  CuisineOption.Chinese,
  CuisineOption.Japanese,
  CuisineOption.Mediterranean,
  CuisineOption.American,
];
