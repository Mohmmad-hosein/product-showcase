import React from 'react';

const ProductFilters = ({ searchTerm, setSearchTerm, minRating, setMinRating }) => {
  return (
    <div className="bg-gray-50 p-6 rounded-lg mb-8">
      <h3 className="text-lg font-medium text-gray-900 mb-4">فیلتر محصولات</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* فیلتر جستجو */}
        <div>
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
            جستجوی محصول
          </label>
          <input
            type="text"
            id="search"
            placeholder="جستجو بر اساس نام یا دسته‌بندی..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>
        
        {/* فیلتر امتیاز */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            حداقل امتیاز
          </label>
          <div className="flex items-center space-x-2 space-x-reverse">
            <input
              type="range"
              min="0"
              max="5"
              step="0.5"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-sm font-medium text-indigo-600 min-w-[40px]">
              {minRating}+
            </span>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>5</span>
          </div>
        </div>
      </div>
      
      {/* دکمه بازنشانی فیلترها */}
      {(searchTerm || minRating > 0) && (
        <button
          onClick={() => {
            setSearchTerm('');
            setMinRating(0);
          }}
          className="mt-4 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
        >
          حذف فیلترها
        </button>
      )}
    </div>
  );
};

export default ProductFilters;