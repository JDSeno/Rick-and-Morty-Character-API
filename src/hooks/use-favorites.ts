'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'rnm-favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(FAVORITES_KEY);
      if (item) {
        setFavorites(JSON.parse(item));
      }
    } catch (error) {
      console.warn('Error reading favorites from localStorage', error);
      setFavorites([]);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.warn('Error writing favorites to localStorage', error);
      }
    }
  }, [favorites, isInitialized]);

  const addFavorite = useCallback((id: number) => {
    setFavorites((prev) => [...new Set([...prev, id])]);
  }, []);

  const removeFavorite = useCallback((id: number) => {
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  }, []);

  const isFavorite = useCallback((id: number) => {
    return favorites.includes(id);
  }, [favorites]);

  const toggleFavorite = useCallback((id: number) => {
    if (isFavorite(id)) {
      removeFavorite(id);
    } else {
      addFavorite(id);
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  return { favorites, toggleFavorite, isFavorite, isInitialized };
}
