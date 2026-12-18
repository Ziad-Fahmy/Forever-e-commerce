import React, { useContext, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Product = () => {

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [selectedImage, setSelectedImage] = useState('');
  const [size, setSize] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const productData = useMemo(
    () => products.find((item) => item._id === productId) || null,
    [products, productId]
  );

  const relatedProducts = useMemo(() => {
    if (!productData) return [];
    return products
      .filter(
        (item) =>
          item._id !== productData._id &&
          item.category === productData.category &&
          item.subCategory === productData.subCategory
      )
      .slice(0, 5);
  }, [products, productData]);

  const activeImage =
    selectedImage && productData?.image.includes(selectedImage)
      ? selectedImage
      : productData?.image[0] || '';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productId]);

  const handleAddToCart = () => {
    if (!size) {
      setFeedback({ type: 'error', text: 'Please select a size before adding to cart.' });
      return;
    }
    if (typeof addToCart === 'function') {
      addToCart(productData._id, size);
    }
    setFeedback({ type: 'success', text: `Added "${productData.name}" (Size ${size}) to cart.` });
  };

  if (!productData) {
    return (
      <div className='border-t border-gray-200 py-24 text-center'>
        <p className='text-xl font-medium text-gray-800'>Product not found</p>
        <p className='mt-2 text-sm text-gray-500'>
          The product you are looking for does not exist or has been removed.
        </p>
        <Link
          to='/collection'
          className='mt-6 inline-block bg-black text-white px-6 py-3 text-xs tracking-wider uppercase hover:bg-gray-800 transition'
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className='border-t border-gray-200 pt-8 sm:pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/* Breadcrumb */}
      <nav className='flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500 mb-6'>
        <Link to='/' className='hover:text-gray-900 transition'>Home</Link>
        <span>/</span>
        <Link to='/collection' className='hover:text-gray-900 transition'>Collection</Link>
        <span>/</span>
        <span>{productData.category}</span>
        <span>/</span>
        <span className='text-gray-800 font-medium truncate'>{productData.name}</span>
      </nav>

      {/* Product Data */}
      <div className='flex gap-8 sm:gap-12 flex-col sm:flex-row'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'
        data-aos='fade-right'>
          <div className='flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto justify-start sm:w-[18.7%] w-full'>
            {productData.image.map((img, index) => (
              <button
                type='button'
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`w-[22%] sm:w-full shrink-0 aspect-13/15 overflow-hidden border transition cursor-pointer ${
                  activeImage === img
                    ? 'border-gray-900 ring-1 ring-gray-900'
                    : 'border-gray-200 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${productData.name} view ${index + 1}`}
                  className='w-full h-full object-cover'
                />
              </button>
            ))}
          </div>

          <div className='w-full sm:w-[80%] aspect-13/15 bg-gray-50 overflow-hidden'>
            <img
              src={activeImage}
              alt={productData.name}
              className='w-full h-full object-cover'
            />
          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'
        data-aos='fade-left'>
          <div className='flex items-center gap-2 text-xs uppercase tracking-wider text-gray-500'>
            <span>{productData.category}</span>
            <span>•</span>
            <span>{productData.subCategory}</span>
            {productData.bestseller && (
              <span className='ml-2 px-2 py-0.5 bg-gray-900 text-white text-[10px] tracking-widest'>
                BESTSELLER
              </span>
            )}
          </div>

          <h1 className='font-medium text-2xl sm:text-3xl mt-2 text-gray-900'>
            {productData.name}
          </h1>

          <div className='flex items-center gap-1 mt-3'>
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_icon} alt='' className='w-3.5' />
            <img src={assets.star_dull_icon} alt='' className='w-3.5' />
            <p className='pl-2 text-sm text-gray-500'>(122 reviews)</p>
          </div>

          <p className='mt-5 text-3xl font-semibold text-gray-900'>
            {currency}{productData.price}
          </p>

          <p className='mt-4 text-sm sm:text-base text-gray-600 md:w-4/5 leading-relaxed'>
            {productData.description}
          </p>

          {/* Size Selector */}
          <div className='flex flex-col gap-3 my-7'>
            <div className='flex items-center justify-between md:w-4/5'>
              <p className='text-sm font-medium text-gray-800'>Select Size</p>
              {size && (
                <span className='text-xs text-gray-500'>Selected: {size}</span>
              )}
            </div>
            <div className='flex flex-wrap gap-2.5'>
              {productData.sizes.map((item) => (
                <button
                  type='button'
                  key={item}
                  onClick={() => {
                    setSize(item);
                    setFeedback({ type: '', text: '' });
                  }}
                  className={`min-w-12 border py-2 px-4 text-sm transition cursor-pointer ${
                    item === size
                      ? 'border-gray-900 bg-gray-900 text-white font-medium'
                      : 'border-gray-300 bg-gray-50 text-gray-700 hover:border-gray-600'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            type='button'
            onClick={handleAddToCart}
            className='bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition cursor-pointer'
          >
            Add to Cart
          </button>

          {feedback.text && (
            <p
              className={`mt-3 text-sm ${
                feedback.type === 'error' ? 'text-red-600' : 'text-emerald-700'
              }`}
            >
              {feedback.text}
            </p>
          )}

          <hr className='mt-8 sm:w-4/5 border-gray-200' />

          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1.5'>
            <p>✓ 100% Original product.</p>
            <p>✓ Cash on delivery is available on this product.</p>
            <p>✓ Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* Description & Reviews Section */}
      <div className='mt-16 sm:mt-20'>
        <div className='flex border-b border-gray-200'>
          <button
            type='button'
            onClick={() => setActiveTab('description')}
            className={`px-5 py-3 text-sm border border-b-0 cursor-pointer transition ${
              activeTab === 'description'
                ? 'font-semibold text-gray-900 border-gray-200 bg-white'
                : 'text-gray-500 border-transparent hover:text-gray-800'
            }`}
          >
            Description
          </button>
          <button
            type='button'
            onClick={() => setActiveTab('reviews')}
            className={`px-5 py-3 text-sm border border-b-0 cursor-pointer transition ${
              activeTab === 'reviews'
                ? 'font-semibold text-gray-900 border-gray-200 bg-white'
                : 'text-gray-500 border-transparent hover:text-gray-800'
            }`}
          >
            Reviews (122)
          </button>
        </div>

        <div className='border border-t-0 border-gray-200 p-6 text-sm text-gray-600 leading-relaxed'>
          {activeTab === 'description' ? (
            <div className='flex flex-col gap-4'>
              <p>
                {productData.description} Crafted with attention to everyday comfort and
                lasting durability, this piece transitions effortlessly from casual outings
                to layered looks.
              </p>
              <p>
                Designed for a clean, modern fit with breathable fabric and easy care.
                Available in multiple sizes ({productData.sizes.join(', ')}).
              </p>
            </div>
          ) : (
            <div className='flex flex-col gap-4'>
              <div className='border-b border-gray-100 pb-3'>
                <p className='font-medium text-gray-800'>Verified Buyer — 5/5</p>
                <p className='mt-1 text-gray-500'>
                  Great fabric quality and true-to-size fit. Delivery was quick as well.
                </p>
              </div>
              <div>
                <p className='font-medium text-gray-800'>Verified Buyer — 4/5</p>
                <p className='mt-1 text-gray-500'>
                  Comfortable for daily wear and matches the product photos accurately.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className='my-16 sm:my-24'
        data-aos='fade-up'>
          <div className='text-center text-3xl py-2 mb-6'>
            <Title text1={'RELATED'} text2={'PRODUCTS'} />
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {relatedProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                name={item.name}
                price={item.price}
                image={item.image}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Product
