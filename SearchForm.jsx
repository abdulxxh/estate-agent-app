import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

function SearchForm({ onSearch }) {
  const [formData, setFormData] = useState({
    type: 'any',
    minPrice: '',
    maxPrice: '',
    minBedrooms: '',
    maxBedrooms: '',
    dateFrom: null,
    dateTo: null,
    postcode: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date, field) => {
    setFormData(prev => ({ ...prev, [field]: date }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gradient-to-r from-gray-100 to-gray-200 p-6 rounded-2xl shadow-lg flex flex-col md:flex-row md:items-end md:space-x-4 space-y-4 md:space-y-0"
    >
      {/* Property Type */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Type</label>
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
        >
          <option value="any">Any</option>
          <option value="house">House</option>
          <option value="flat">Flat</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Price</label>
        <div className="flex space-x-2">
          <input
            type="number"
            name="minPrice"
            value={formData.minPrice}
            onChange={handleChange}
            placeholder="Min"
            className="w-20 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
          <input
            type="number"
            name="maxPrice"
            value={formData.maxPrice}
            onChange={handleChange}
            placeholder="Max"
            className="w-20 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Bedrooms</label>
        <div className="flex space-x-2">
          <input
            type="number"
            name="minBedrooms"
            value={formData.minBedrooms}
            onChange={handleChange}
            placeholder="Min"
            className="w-20 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
          <input
            type="number"
            name="maxBedrooms"
            value={formData.maxBedrooms}
            onChange={handleChange}
            placeholder="Max"
            className="w-20 border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          />
        </div>
      </div>

      {/* Date Range */}
      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Date From</label>
        <DatePicker
          selected={formData.dateFrom}
          onChange={(date) => handleDateChange(date, 'dateFrom')}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          placeholderText="Start"
        />
      </div>

      <div className="flex flex-col">
        <label className="text-gray-700 font-medium mb-1">Date To</label>
        <DatePicker
          selected={formData.dateTo}
          onChange={(date) => handleDateChange(date, 'dateTo')}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
          placeholderText="End"
        />
      </div>

      {/* Postcode */}
      <div className="flex flex-col md:flex-row md:items-end md:flex-1">
        <label className="text-gray-700 font-medium mb-1 md:mr-2">Postcode</label>
        <input
          type="text"
          name="postcode"
          value={formData.postcode}
          onChange={handleChange}
          placeholder="e.g. BR1, NW1"
          className="border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400"
        />
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          className="bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-colors duration-200"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
