import React from 'react';
import { useQuery } from 'react-query';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from './LoadingSpinner';

const fetchProductDetail = async (id) => {
  const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
  return data;
};

const ProductDetail = () => {
  const { id } = useParams();
  const { data: product, isLoading, isError, error } = useQuery(
    ['product', id],
    () => fetchProductDetail(id)
  );

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <div>خطا در دریافت اطلاعات محصول: {error.message}</div>;
  if (!product) return <div>محصول یافت نشد</div>;

  const discountedPrice = product.price - (product.price * product.discountPercentage / 100);

  return (
    <div  className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Breadcrumb */}
      <nav className="bg-gray-50 px-6 py-4">
        <ol className="flex space-x-2 space-x-reverse text-sm">
          <li>
            <Link to="/" className="text-indigo-600 hover:text-indigo-800">
              محصولات
            </Link>
          </li>
          <li className="text-gray-500">/</li>
          <li className="text-gray-500">{product.category}</li>
          <li className="text-gray-500">/</li>
          <li className="text-gray-500">{product.title}</li>
        </ol>
      </nav>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* تصاویر محصول */}
          <div>
            <div className="aspect-w-1 aspect-h-1">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-96 object-contain rounded-lg"
              />
            </div>
            <div className="grid grid-cols-4 gap-2 mt-4">
              {product.images?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-20 object-cover rounded cursor-pointer hover:opacity-75"
                />
              ))}
            </div>
          </div>

          {/* اطلاعات محصول */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h1>
            
            <div  className="flex gap-5 justify-center items-center mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`}
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">
                {product.rating} از 5 ({product.reviews?.length || 0} نظر)
              </span>
            </div>

            <p className="text-gray-700 mb-6">{product.description}</p>

            {/* قیمت */}
            <div className="mb-6">
              <div className="flex justify-center items-center space-x-3 space-x-reverse">
                <span className="text-3xl font-bold text-gray-900">
                  ${discountedPrice.toFixed(2)}
                </span>
                {product.discountPercentage > 0 && (
                  <>
                    <span className="text-xl text-gray-500 line-through">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded">
                      {product.discountPercentage}% تخفیف
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* اطلاعات کلی */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <span className="text-sm text-gray-500">برند:</span>
                <p className="font-medium">{product.brand}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">دسته‌بندی:</span>
                <p className="font-medium">{product.category}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">موجودی:</span>
                <p className="font-medium">{product.stock} عدد</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">SKU:</span>
                <p className="font-medium">{product.sku}</p>
              </div>
            </div>

            {/* دکمه‌های action */}
            <div className="flex justify-center space-x-3 gap-5 space-x-reverse mb-6">
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
                افزودن به سبد خرید
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                افزودن به علاقه‌مندی‌ها
              </button>
            </div>

            {/* اطلاعات فنی */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-3">اطلاعات فنی</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="text-gray-500">وزن:</span> {product.weight} گرم</div>
                <div><span className="text-gray-500">ابعاد:</span> {product.dimensions?.width} × {product.dimensions?.height} × {product.dimensions?.depth}</div>
                <div><span className="text-gray-500">گارانتی:</span> {product.warrantyInformation}</div>
                <div><span className="text-gray-500">حداقل سفارش:</span> {product.minimumOrderQuantity} عدد</div>
              </div>
            </div>
          </div>
        </div>

        {/* اطلاعات بیشتر */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* نظرات */}
          <div>
            <h3 className="text-xl font-bold mb-4">نظرات کاربران ({product.reviews?.length || 0})</h3>
            <div className="space-y-4">
              {product.reviews?.map((review, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{review.reviewerName}</h4>
                      <p className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString('fa-IR')}</p>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* اطلاعات حمل و نقل و بازگشت */}
          <div>
            <h3 className="text-xl font-bold mb-4">اطلاعات بیشتر</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">حمل و نقل</h4>
                <p className="text-sm text-gray-700">{product.shippingInformation}</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">سیاست بازگشت</h4>
                <p className="text-sm text-gray-700">{product.returnPolicy}</p>
              </div>
              <div>
                <h4 className="font-medium mb-2">وضعیت موجودی</h4>
                <p className="text-sm text-gray-700">{product.availabilityStatus}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;