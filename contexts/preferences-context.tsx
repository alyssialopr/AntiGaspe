import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import type { Allergy, DietPreference } from '@/types/preferences';

const STORAGE_KEY = 'antigaspe.preferences';

type StoredPreferences = {
  diet: DietPreference;
  allergies: Allergy[];
};

const DEFAULT_PREFERENCES: StoredPreferences = {
  diet: 'Aucun',
  allergies: [],
};

type PreferencesContextValue = {
  diet: DietPreference;
  allergies: Allergy[];
  setDiet: (diet: DietPreference) => void;
  toggleAllergy: (allergy: Allergy) => void;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<StoredPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) => {
      if (value) {
        setPreferences(JSON.parse(value));
      }
    });
  }, []);

  function persist(next: StoredPreferences) {
    setPreferences(next);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function setDiet(diet: DietPreference) {
    persist({ ...preferences, diet });
  }

  function toggleAllergy(allergy: Allergy) {
    const hasAllergy = preferences.allergies.includes(allergy);
    const allergies = hasAllergy
      ? preferences.allergies.filter((item) => item !== allergy)
      : [...preferences.allergies, allergy];
    persist({ ...preferences, allergies });
  }

  return (
    <PreferencesContext.Provider
      value={{ diet: preferences.diet, allergies: preferences.allergies, setDiet, toggleAllergy }}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
