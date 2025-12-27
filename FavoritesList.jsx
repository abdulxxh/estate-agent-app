import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from './FavoritesContext';

function FavoritesList() {
  const { favorites, removeFromFavorites, clearFavorites } = useFavorites();

  return (
    <div className="bg-white p-4 rounded-xl shadow-md sticky top-24 max-h">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Favorites</h2>
        {favorites.length > 0 && (
          <button
            onClick={clearFavorites}
            className="text-red-500 hover:text-red-600 text-sm"
          >
            Clear
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No favorites yet.
        </p>
      ) : (
        <div className="space-y-3">
          {favorites.map((property) => (
            <div
              key={property.id}
              className="border rounded-lg p-2 hover:shadow transition"
            >
              <Link
                to={`/property/${property.id}`}
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                {property.title}
              </Link>
              <p className="text-xs text-gray-600">
                Rs {property.price.toLocaleString()}
              </p>
              <button
                onClick={() => removeFromFavorites(property.id)}
                className="text-red-500 hover:text-red-600 text-xs mt-1"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesList;
