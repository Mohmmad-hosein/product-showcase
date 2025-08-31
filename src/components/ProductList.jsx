import React, { useState, useMemo } from 'react';
import { useQuery } from 'react-query';
import axios from 'axios';
import ProductCard from './ProductCard';
import Pagination from './Pagination';
import LoadingSpinner from './LoadingSpinner';
import ProductFilters from './ProductFilters';

const fetchProducts = async (page = 1) => {
  const limit = 12;
  const skip = (page - 1) * limit;
  const { data } = await axios.get(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  return data;
};

const ProductList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  
  const { data, isLoading, isError, error } = useQuery(
    ['products', currentPage],
    () => fetchProducts(currentPage),
    { keepPreviousData: true }
  );

  // فیلتر کردن محصولات بر اساس جستجو و امتیاز
  const filteredProducts = useMemo(() => {
    if (!data?.products) return [];
    
    return data.products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRating = product.rating >= minRating;
      
      return matchesSearch && matchesRating;
    });
  }, [data, searchTerm, minRating]);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <div>خطا در دریافت داده‌ها: {error.message}</div>;

  const totalPages = Math.ceil(data.total / 10);

  return (
    <div className="bg-white">
      <div className="max-w-2xl mx-auto py-8 px-4 sm:py-12 sm:px-6 lg:max-w-7xl lg:px-8">
        
        {/* کامپوننت فیلترها */}
        <ProductFilters 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          minRating={minRating}
          setMinRating={setMinRating}
        />
        
        {/* نمایش تعداد محصولات فیلتر شده */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            نمایش {filteredProducts.length} از {data.products.length} محصول
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">محصولی با فیلترهای انتخاب شده یافت نشد</p>
          </div>
        )}
        
        <Pagination 
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={setCurrentPage} 
        />
      </div>
    </div>
  );
};

export default ProductList;