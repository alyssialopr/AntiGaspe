import { createContext, useContext, useState, type ReactNode } from "react";

import { addDays, todayISO } from "@/lib/date-utils";
import type { Ingredient } from "@/types/ingredient";

function seedIngredients(): Ingredient[] {
  const today = todayISO();
  return [
    {
      id: "1",
      name: "Lait",
      quantity: 1,
      unit: "l",
      expiryDate: addDays(today, 1),
    },
    {
      id: "2",
      name: "Yaourt",
      quantity: 4,
      unit: "pièce(s)",
      expiryDate: addDays(today, 3),
    },
    {
      id: "3",
      name: "Tomates",
      quantity: 500,
      unit: "g",
      expiryDate: addDays(today, 5),
    },
    {
      id: "4",
      name: "Épinards",
      quantity: 200,
      unit: "g",
      expiryDate: addDays(today, -1),
    },
    {
      id: "5",
      name: "Œufs",
      quantity: 6,
      unit: "pièce(s)",
      expiryDate: addDays(today, 10),
    },
    {
      id: "6",
      name: "Riz",
      quantity: 1,
      unit: "kg",
      expiryDate: addDays(today, 200),
    },
  ];
}

type FridgeContextValue = {
  ingredients: Ingredient[];
  addIngredient: (ingredient: Omit<Ingredient, "id">) => void;
  removeIngredient: (id: string) => void;
};

const FridgeContext = createContext<FridgeContextValue | null>(null);

export function FridgeProvider({ children }: { children: ReactNode }) {
  const [ingredients, setIngredients] = useState<Ingredient[]>(seedIngredients);

  function addIngredient(ingredient: Omit<Ingredient, "id">) {
    setIngredients((prev) => [
      ...prev,
      { ...ingredient, id: Date.now().toString() },
    ]);
  }

  function removeIngredient(id: string) {
    setIngredients((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <FridgeContext.Provider
      value={{ ingredients, addIngredient, removeIngredient }}
    >
      {children}
    </FridgeContext.Provider>
  );
}

export function useFridge() {
  const context = useContext(FridgeContext);
  if (!context) {
    throw new Error("useFridge must be used within a FridgeProvider");
  }
  return context;
}
