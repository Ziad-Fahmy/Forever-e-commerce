import React, { useContext, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'

const PlaceOrder = () => {

  const {
    products,
    currency,
    delivery_fee,
    cartItems,
    getCartAmount,
    clearCart,
    placeOrder
  } = useContext(ShopContext);

  const navigate = useNavigate();

  const [method, setMethod] = useState('cod');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartData.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    placeOrder({
      items: cartData.map((item) => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        size: item.size,
        quantity: item.quantity
      })),
      subtotal: cartAmount,
      shippingFee,
      amount: totalAmount,
      address: { ...formData },
      paymentMethod: method
    });

    toast.success('Order placed successfully');
    clearCart();
    navigate('/orders');
  };

  const inputClass = 'w-full border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-gray-900 transition';
  const labelClass = 'block text-xs uppercase tracking-wider text-gray-500 mb-2';
  const paymentClass = (value) => `flex items-center gap-3 w-full border p-3 px-4 transition cursor-pointer ${
    method === value
      ? 'border-gray-900 ring-1 ring-gray-900'
      : 'border-gray-300 hover:border-gray-600'
  }`;
  const radioClass = (value) => `w-3.5 h-3.5 rounded-full border shrink-0 ${
    method === value ? 'bg-gray-900 border-gray-900' : 'border-gray-400'
  }`;

  return (
    <div className='border-t border-gray-200 pt-8 sm:pt-10'>


      {cartData.length === 0 ? (
        <div className='py-20 sm:py-24 text-center'>
          <p className='text-xl font-medium text-gray-800'>Your cart is empty</p>
          <p className='mt-2 text-sm text-gray-500'>
            Add some products to your cart before placing an order.
          </p>
          <Link
            to='/collection'
            className='mt-6 inline-block bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition'
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className='flex flex-col lg:flex-row gap-10 lg:gap-14 pt-6 sm:pt-8'
        >

          {/* Delivery Information */}
          <div className='flex-1 max-w-140' data-aos='fade-up'>
            <div className='text-xl sm:text-2xl mb-6'>
              <Title text1={'DELIVERY'} text2={'INFORMATION'} />
            </div>

            <div className='flex flex-col gap-5'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label htmlFor='firstName' className={labelClass}>First Name</label>
                  <input
                    id='firstName'
                    name='firstName'
                    type='text'
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder='John'
                    autoComplete='given-name'
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor='lastName' className={labelClass}>Last Name</label>
                  <input
                    id='lastName'
                    name='lastName'
                    type='text'
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder='Doe'
                    autoComplete='family-name'
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor='email' className={labelClass}>Email</label>
                <input
                  id='email'
                  name='email'
                  type='email'
                  value={formData.email}
                  onChange={handleChange}
                  placeholder='you@example.com'
                  autoComplete='email'
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor='street' className={labelClass}>Street</label>
                <input
                  id='street'
                  name='street'
                  type='text'
                  value={formData.street}
                  onChange={handleChange}
                  placeholder='123 Main Street'
                  autoComplete='street-address'
                  required
                  className={inputClass}
                />
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label htmlFor='city' className={labelClass}>City</label>
                  <input
                    id='city'
                    name='city'
                    type='text'
                    value={formData.city}
                    onChange={handleChange}
                    placeholder='Cairo'
                    autoComplete='address-level2'
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor='state' className={labelClass}>State</label>
                  <input
                    id='state'
                    name='state'
                    type='text'
                    value={formData.state}
                    onChange={handleChange}
                    placeholder='Cairo'
                    autoComplete='address-level1'
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div>
                  <label htmlFor='zipcode' className={labelClass}>Zipcode</label>
                  <input
                    id='zipcode'
                    name='zipcode'
                    type='text'
                    value={formData.zipcode}
                    onChange={handleChange}
                    placeholder='11511'
                    autoComplete='postal-code'
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor='country' className={labelClass}>Country</label>
                  <input
                    id='country'
                    name='country'
                    type='text'
                    value={formData.country}
                    onChange={handleChange}
                    placeholder='Egypt'
                    autoComplete='country-name'
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor='phone' className={labelClass}>Phone</label>
                <input
                  id='phone'
                  name='phone'
                  type='tel'
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder='+20 101 814 6104'
                  autoComplete='tel'
                  required
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* Order Summary & Payment */}
          <div className='w-full lg:w-[450px] shrink-0' data-aos='fade-up'>
            <div className='text-xl sm:text-2xl mb-6'>
              <Title text1={'CART'} text2={'TOTALS'} />
            </div>

            {/* Items */}
            <div className='max-h-72 overflow-y-auto'>
              {cartData.map((item) => (
                <div
                  key={`${item._id}-${item.size}`}
                  className='flex items-center gap-3 py-3 border-b border-gray-100 last:border-b-0'
                >
                  <div className='w-14 shrink-0 aspect-13/15 overflow-hidden bg-gray-50'>
                    <img
                      src={item.image[0]}
                      alt={item.name}
                      className='w-full h-full object-cover'
                    />
                  </div>
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm text-gray-800 truncate'>{item.name}</p>
                    <p className='text-xs text-gray-500 mt-0.5'>
                      Size: {item.size} × {item.quantity}
                    </p>
                  </div>
                  <p className='text-sm font-medium text-gray-900 shrink-0'>
                    {currency}{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className='mt-4'>
              <div className='flex justify-between text-sm sm:text-base text-gray-600'>
                <p>Subtotal</p>
                <p>{currency}{cartAmount.toFixed(2)}</p>
              </div>
              <hr className='my-3 border-gray-200' />

              <div className='flex justify-between text-sm sm:text-base text-gray-600'>
                <p>Shipping Fee</p>
                <p>{currency}{shippingFee.toFixed(2)}</p>
              </div>
              <hr className='my-3 border-gray-200' />

              <div className='flex justify-between text-base sm:text-lg font-semibold text-gray-900'>
                <p className='tracking-wider'>TOTAL</p>
                <p>{currency}{totalAmount.toFixed(2)}</p>
              </div>
            </div>

            {/* Payment Method */}
            <div className='mt-8'>
              <p className='text-xs uppercase tracking-wider text-gray-500 mb-3'>
                Payment Method
              </p>
              <div className='flex flex-col gap-3'>
                <button
                  type='button'
                  onClick={() => setMethod('stripe')}
                  aria-pressed={method === 'stripe'}
                  className={paymentClass('stripe')}
                >
                  <span className={radioClass('stripe')} />
                  <img src={assets.stripe_logo} alt='Stripe' className='h-5 w-auto object-contain' />
                </button>

                <button
                  type='button'
                  onClick={() => setMethod('razorpay')}
                  aria-pressed={method === 'razorpay'}
                  className={paymentClass('razorpay')}
                >
                  <span className={radioClass('razorpay')} />
                  <img src={assets.razorpay_logo} alt='Razorpay' className='h-5 w-auto object-contain' />
                </button>

                <button
                  type='button'
                  onClick={() => setMethod('cod')}
                  aria-pressed={method === 'cod'}
                  className={paymentClass('cod')}
                >
                  <span className={radioClass('cod')} />
                  <span className='text-gray-700 text-sm font-medium tracking-wider'>
                    CASH ON DELIVERY
                  </span>
                </button>
              </div>
            </div>

            <div className='w-full text-end my-8'>
              <button
                type='submit'
                className='w-full sm:w-auto bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition cursor-pointer'
              >
                Place Order
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}

export default PlaceOrder
