// in src/hooks/useFavorites.js

import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'mealFavorites';

// This helper function gets the list from localStorage
const getInitialFavorites = () => {
  const storedFavorites = localStorage.getItem(FAVORITES_KEY);
  // localStorage only stores strings, so we must parse the JSON
  return storedFavorites ? JSON.parse(storedFavorites) : [];
};

export const useFavorites = () => {
  // 1. We initialize our state by calling the helper function *once*
  const [favoriteIds, setFavoriteIds] = useState(getInitialFavorites);

  // 2. This effect runs *only when* 'favoriteIds' state changes
  //    It saves the new list back to localStorage.
  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  // 3. This is the function our components will call
  const toggleFavorite = (idMeal) => {
    setFavoriteIds((prevIds) => {
      // Check if the ID is already in the list
      if (prevIds.includes(idMeal)) {
        // Yes: Return a new list *without* that ID
        return prevIds.filter((id) => id !== idMeal);
      } else {
        // No: Return a new list *with* that ID added
        return [...prevIds, idMeal];
      }
    });
  };

  // 4. A helper to quickly check if an item is favorited
  const isFavorite = (idMeal) => favoriteIds.includes(idMeal);

  // 5. We return the tools our components need
  return { toggleFavorite, isFavorite, favoriteIds };
};