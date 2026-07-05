export const UNITS = ['pièce(s)', 'g', 'kg', 'ml', 'l', 'paquet'] as const;

export type Unit = (typeof UNITS)[number];

export type Ingredient = {
  id: string;
  name: string;
  quantity: number;
  unit: Unit;
  expiryDate: string;
};
