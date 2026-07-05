import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'antigaspe.likedRecipeIds';

type FavoritesContextValue = {
  likedRecipeIds: string[];
  isLiked: (id: string) => boolean;
  addLike: (id: string) => void;
  removeLike: (id: string) => void;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [likedRecipeIds, setLikedRecipeIds] = useState<string[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) => {
      if (value) {
        setLikedRecipeIds(JSON.parse(value));
      }
    });
  }, []);

  function persist(ids: string[]) {
    setLikedRecipeIds(ids);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }

  function isLiked(id: string) {
    return likedRecipeIds.includes(id);
  }

  function addLike(id: string) {
    if (!likedRecipeIds.includes(id)) {
      persist([...likedRecipeIds, id]);
    }
  }

  function removeLike(id: string) {
    persist(likedRecipeIds.filter((likedId) => likedId !== id));
  }

  return (
    <FavoritesContext.Provider value={{ likedRecipeIds, isLiked, addLike, removeLike }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
