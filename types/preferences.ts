export const DIET_OPTIONS = ['Aucun', 'Végétarien', 'Végan', 'Sans gluten', 'Sans lactose'] as const;

export type DietPreference = (typeof DIET_OPTIONS)[number];

export const ALLERGY_OPTIONS = [
  'Arachides',
  'Fruits à coque',
  'Gluten',
  'Lactose',
  'Œufs',
  'Fruits de mer',
  'Soja',
] as const;

export type Allergy = (typeof ALLERGY_OPTIONS)[number];
