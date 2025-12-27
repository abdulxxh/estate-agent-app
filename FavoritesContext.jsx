import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

/**
 * FavoritesContext
 * ----------------
 * Stores and manages the user's favorite properties.
 * Data is persisted using localStorage.
 */
const FavoritesContext = createContext(null);

/**
 * FavoritesProvider
 * -----------------
 * Wraps the app and provides favorite-related state and actions.
 */
export function FavoritesProvider({ children }) {
  /**
   * Initialize favorites from localStorage
   * Falls back to an empty array if data is missing or invalid
   */
  const [favorites, setFavorites] = useState(() => {
    try {
      const storedFavorites = localStorage.getItem('favorites');
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch (error) {
      console.error('Failed to load favorites:', error);
      return [];
    }
  });

  /**
   * Persist favorites whenever they change
   */
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites));
    } catch (error) {
      console.error('Failed to save favorites:', error);
    }
  }, [favorites]);

  /**
   * Add a property to favorites
   * Prevents duplicates and invalid data
   */
  const addToFavorites = (property) => {
    if (!property || !property.id) {
      console.warn('Invalid property passed to addToFavorites:', property);
      return;
    }

    setFavorites((prevFavorites) => {
      const alreadyExists = prevFavorites.some(
        (p) => p.id === property.id
      );

      return alreadyExists
        ? prevFavorites
        : [...prevFavorites, property];
    });
  };

  /**
   * Remove a property from favorites by ID
   */
  const removeFromFavorites = (propertyId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.filter((p) => p.id !== propertyId)
    );
  };

  /**
   * Clear all favorite properties
   */
  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

/**
 * useFavorites
 * ------------
 * Custom hook to access favorites context safely
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      'useFavorites must be used within a FavoritesProvider'
    );
  }

  return context;
}
