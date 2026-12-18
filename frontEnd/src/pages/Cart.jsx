import React, { useContext, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import AOS from 'aos'

const Cart = () => {

  const {
    products,
    currency,
    delivery_fee,
    cartItems,
    updateQuantity,
    removeFromCart,
    getCartAmount
  } = useContext(ShopContext);

  const navigate = useNavigate();

  const cartData = useMemo(() => {
    const tempData = [];
    for (const itemId in cartItems) {
      const productData = products.find((product) => product._id === itemId);
      if (!productData) {
        continue;
      }
      for (const size in cartItems[itemId]) {
        if (cartItems[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            name: productData.name,
            price: productData.price,
            image: productData.image,
            category: productData.category,
            subCategory: productData.subCategory,
            size,
            quantity: cartItems[itemId][size]
          });
        }
      }
    }
    return tempData;
  }, [cartItems, products]);

  const cartAmount = getCartAmount();
  const shippingFee = cartData.length === 0 ? 0 : delivery_fee;
  const totalAmount = cartAmount + shippingFee;

  useEffect(() => {
    AOS.refreshHard();
  }, [cartData.length]);

  return (
    <div className='border-t border-gray-200 pt-8 sm:pt-10'>

      {/* Heading */}
      <div className='text-2xl sm:text-3xl'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {cartData.length === 0 ? (
        <div className='py-20 sm:py-24 text-center'>
          <p className='text-xl font-medium text-gray-800'>Your cart is empty</p>
          <p className='mt-2 text-sm text-gray-500'>
            Looks like you haven&apos;t added anything to your cart yet.
          </p>
          <Link
            to='/collection'
            className='mt-6 inline-block bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition'
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Items */}
          <div className='mt-6' data-aos='fade-up'>
            {cartData.map((item) => (
              <div
                key={`${item._id}-${item.size}`}
                className='py-4 sm:py-5 border-t border-gray-200 last:border-b'
              >
                <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6'>

                  {/* Product Info */}
                  <div className='flex items-start gap-4 sm:gap-6 flex-1 min-w-0'>
                    <Link
                      to={`/product/${item._id}`}
                      className='w-20 sm:w-24 shrink-0 aspect-13/15 overflow-hidden bg-gray-50'
                    >
                      <img
                        src={item.image[0]}
                        alt={item.name}
                        className='w-full h-full object-cover'
                      />
                    </Link>
                    <div className='flex flex-col gap-1.5 min-w-0'>
                      <Link
                        to={`/product/${item._id}`}
                        className='text-sm sm:text-base font-medium text-gray-800 hover:text-gray-500 transition'
                      >
                        {item.name}
                      </Link>
                      <p className='text-xs uppercase tracking-wider text-gray-500'>
                        {item.category} • {item.subCategory}
                      </p>
                      <div className='flex items-center gap-3 mt-1'>
                        <p className='text-sm font-medium text-gray-900'>
                          {currency}{item.price}
                        </p>
                        <span className='px-2 py-0.5 bg-gray-100 border border-gray-200 text-gray-600 text-xs'>
                          Size: {item.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity, Line Total & Remove */}
                  <div className='flex items-center justify-between gap-4 sm:gap-8 pl-24 sm:pl-0'>
                    <div className='inline-flex items-center border border-gray-300'>
                      <button
                        type='button'
                        aria-label='Decrease quantity'
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item._id, item.size, item.quantity - 1)}
                        className='w-8 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer'
                      >
                        -
                      </button>
                      <span className='w-10 text-center text-sm font-medium text-gray-800'>
                        {item.quantity}
                      </span>
                      <button
                        type='button'
                        aria-label='Increase quantity'
                        onClick={() => updateQuantity(item._id, item.size, item.quantity + 1)}
                        className='w-8 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition cursor-pointer'
                      >
                        +
                      </button>
                    </div>

                    <p className='w-20 text-right text-sm font-medium text-gray-900'>
                      {currency}{(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      type='button'
                      onClick={() => removeFromCart(item._id, item.size)}
                      aria-label={`Remove ${item.name} from cart`}
                      className='p-1 cursor-pointer opacity-70 hover:opacity-100 transition'
                    >
                      <img src={assets.bin_icon} alt='' className='w-4 sm:w-5' />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Totals */}
          <div className='flex justify-end my-12 sm:my-20' data-aos='fade-up'>
            <div className='w-full sm:w-[450px]'>
              <div className='text-2xl'>
                <Title text1={'CART'} text2={'TOTALS'} />
              </div>

              <div className='flex justify-between text-sm sm:text-base text-gray-600'>
                <p>Subtotal</p>
                <p>{currency}{cartAmount.toFixed(2)}</p>
              </div>
              <hr className='my-3 border-gray-200' />

              <div className='flex justify-between text-sm sm:text-base text-gray-600'>
                <p>Shipping Fee</p>
                <p>{shippingFee === 0 ? 'Free' : `${currency}${shippingFee.toFixed(2)}`}</p>
              </div>
              <hr className='my-3 border-gray-200' />

              <div className='flex justify-between text-base sm:text-lg font-semibold text-gray-900'>
                <p className='tracking-wider'>TOTAL</p>
                <p>{currency}{totalAmount.toFixed(2)}</p>
              </div>

              <div className='w-full text-end my-8'>
                <button
                  type='button'
                  onClick={() => navigate('/place-order')}
                  className='w-full sm:w-auto bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition cursor-pointer'
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Cart
