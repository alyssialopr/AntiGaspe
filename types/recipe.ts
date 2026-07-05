import type { Unit } from '@/types/ingredient';

export type RecipeIngredient = {
  name: string;
  quantity: number;
  unit: Unit;
};

export type Recipe = {
  id: string;
  title: string;
  image: string;
  time: number;
  servings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
};
