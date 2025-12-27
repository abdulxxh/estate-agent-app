import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-purple-500 shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-white">
          EstateFinder
        </Link>
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
            />
          </svg>
        </button>
        <div
  className={`md:flex md:items-center space-y-4 md:space-y-0 md:space-x-4 ${
    isOpen ? 'block' : 'hidden'
  }`}
>
  <Link
    to="/"
    className="px-4 py-2 rounded-lg bg-white text-purple-600 font-semibold hover:bg-purple-100 transition"
  >
    Home
  </Link>

  <Link
    to="/favorites"
    className="px-4 py-2 rounded-lg border border-white text-white font-semibold hover:bg-white hover:text-purple-600 transition"
  >
    Favorites
  </Link>
</div>

      </div>
    </nav>
  );
};

export default Navbar;
