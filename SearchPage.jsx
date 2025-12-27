import React, { useState } from 'react';
import SearchForm from './SearchForm';
import PropertyList from './PropertyList';
import FavoritesList from './FavoritesList';
import propertiesData from '../data/properties.json';

function SearchPage() {
  const [searchResults, setSearchResults] = useState(propertiesData.properties);

  const handleSearch = (criteria) => {
    let filtered = propertiesData.properties;

    if (criteria.type && criteria.type !== 'any') {
      filtered = filtered.filter(p => p.type === criteria.type);
    }

    if (criteria.minPrice) {
      filtered = filtered.filter(p => p.price >= criteria.minPrice);
    }

    if (criteria.maxPrice) {
      filtered = filtered.filter(p => p.price <= criteria.maxPrice);
    }

    if (criteria.minBedrooms) {
      filtered = filtered.filter(p => p.bedrooms >= criteria.minBedrooms);
    }

    if (criteria.maxBedrooms) {
      filtered = filtered.filter(p => p.bedrooms <= criteria.maxBedrooms);
    }

    if (criteria.dateFrom) {
      filtered = filtered.filter(
        p => new Date(p.dateAdded) >= new Date(criteria.dateFrom)
      );
    }

    if (criteria.dateTo) {
      filtered = filtered.filter(
        p => new Date(p.dateAdded) <= new Date(criteria.dateTo)
      );
    }

    if (criteria.postcode) {
      filtered = filtered.filter(p =>
        p.postcode.toLowerCase().startsWith(criteria.postcode.toLowerCase())
      );
    }

    setSearchResults(filtered);
  };

  return (
    <div className="space-y-6">

      {/* 🔍 FULL-WIDTH SEARCH BAR */}
      <div className="w-full">
        <SearchForm onSearch={handleSearch} />
      </div>

      {/* 🧱 MAIN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Property Cards */}
        <div className="lg:col-span-3">
          <PropertyList properties={searchResults} />
        </div>

        {/* Favorites Sidebar */}
        <div className="lg:col-span-1">
          <FavoritesList />
        </div>

      </div>
    </div>
  );
}

export default SearchPage;
