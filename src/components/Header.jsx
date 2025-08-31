import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-3xl font-bold text-gray-900 hover:text-indigo-600 transition-colors">
          فروشگاه محصولات
        </Link>
      </div>
    </header>
  );
};

export default Header;