import React from 'react';
import { Link } from 'react-router-dom';
import { useDrag } from 'react-dnd';
import { useFavorites } from '../components/FavoritesContext';

function PropertyCard({ property }) {
  const { addToFavorites, removeFromFavorites, favorites } = useFavorites();
  const isInFavorites = favorites.some(fav => fav.id === property.id);

  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'property',
    item: property,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const handleToggleFavorite = () => {
    if (isInFavorites) {
      removeFromFavorites(property.id);
    } else {
      addToFavorites(property);
    }
  };

  return (
    <div
      ref={drag}
      className={`bg-purple-200 rounded-lg shadow-md overflow-hidden ${
        isDragging ? 'opacity-50' : 'opacity-100'
      }`}
    >
      <img
        src={property.images[0]}
        alt={property.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
        <p className="text-gray-600 mb-2">{property.shortDescription}</p>

        <span className="block text-lg font-bold mb-3">
          Rs {property.price.toLocaleString()}
        </span>

        {/* Add / Remove Favorites */}
        <button
          onClick={handleToggleFavorite}
          className={`w-full px-4 py-2 rounded mb-2 ${
            isInFavorites
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-blue-500 hover:bg-blue-600'
          } text-white`}
        >
          {isInFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>

        {/* View Details BELOW */}
        <Link
          to={`/property/${property.id}`}
          className="block text-center text-blue-600 hover:text-blue-700 font-medium"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

function PropertyList({ properties }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

export default PropertyList;
