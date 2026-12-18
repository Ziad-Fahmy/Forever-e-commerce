import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/assets'

const ORDER_STEPS = ['Order Placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];

const PAYMENT_LABELS = {
  cod: 'Cash on Delivery',
  stripe: 'Stripe',
  razorpay: 'Razorpay'
};

const Orders = () => {

  const { orders, products, currency } = useContext(ShopContext);
  const [trackedOrderId, setTrackedOrderId] = useState(null);

  const trackedOrder = orders.find((order) => order._id === trackedOrderId) || null;
  const trackedStep = trackedOrder
    ? Math.max(0, ORDER_STEPS.indexOf(trackedOrder.status))
    : 0;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });

  return (
    <div className='border-t border-gray-200 pt-8 sm:pt-10'>

      {/* Heading */}
      <div className='text-2xl sm:text-3xl'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      {orders.length === 0 ? (
        <div className='py-20 sm:py-24 text-center'>
          <p className='text-xl font-medium text-gray-800'>No orders yet</p>
          <p className='mt-2 text-sm text-gray-500'>
            Once you place an order, it will appear here.
          </p>
          <Link
            to='/collection'
            className='mt-6 inline-block bg-black text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition'
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className='mt-6'>
          {orders.map((order) => {
            const currentStep = Math.max(0, ORDER_STEPS.indexOf(order.status));
            const address = order.address || {};

            return (
              <div
                key={order._id}
                className='py-5 sm:py-6 border-t border-gray-200 last:border-b'
              >
                <div className='flex flex-col lg:flex-row gap-5 lg:gap-10'>

                  {/* Order Info */}
                  <div className='flex-1 min-w-0'>
                    <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
                      <p className='text-sm font-medium text-gray-900'>#{order._id}</p>
                      <span className='text-xs text-gray-500'>{formatDate(order.date)}</span>
                      <span className='px-2 py-0.5 bg-gray-900 text-white text-[10px] tracking-widest uppercase'>
                        {order.status}
                      </span>
                    </div>

                    {/* Order Items */}
                    <div className='mt-4 flex flex-col gap-3'>
                      {order.items.map((item, index) => {
                        const productData = products.find((product) => product._id === item._id);
                        const image = productData?.image?.[0];

                        return (
                          <div
                            key={`${item._id}-${item.size}-${index}`}
                            className='flex items-center gap-3'
                          >
                            <Link
                              to={`/product/${item._id}`}
                              className='w-14 shrink-0 aspect-13/15 overflow-hidden bg-gray-50'
                            >
                              {image ? (
                                <img
                                  src={image}
                                  alt={item.name}
                                  className='w-full h-full object-cover'
                                />
                              ) : (
                                <div className='w-full h-full flex items-center justify-center text-[10px] text-gray-400'>
                                  No image
                                </div>
                              )}
                            </Link>
                            <div className='flex-1 min-w-0'>
                              <Link
                                to={`/product/${item._id}`}
                                className='block text-sm text-gray-800 hover:text-gray-500 transition truncate'
                              >
                                {item.name}
                              </Link>
                              <p className='text-xs text-gray-500 mt-0.5'>
                                Size: {item.size} × {item.quantity}
                              </p>
                            </div>
                            <p className='text-sm font-medium text-gray-900 shrink-0'>
                              {currency}{(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className='mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-1 text-xs sm:text-sm text-gray-500'>
                      <p>
                        Payment:{' '}
                        <span className='text-gray-700'>
                          {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
                        </span>
                      </p>
                      <p>
                        Deliver to:{' '}
                        <span className='text-gray-700'>
                          {address.firstName} {address.lastName}
                          {address.city ? `, ${address.city}` : ''}
                          {address.country ? `, ${address.country}` : ''}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Total & Tracking */}
                  <div className='w-full lg:w-72 shrink-0 flex flex-col'>
                    <div className='flex items-baseline justify-between gap-4'>
                      <span className='text-xs uppercase tracking-wider text-gray-500'>Total</span>
                      <span className='text-lg font-semibold text-gray-900'>
                        {currency}{Number(order.amount).toFixed(2)}
                      </span>
                    </div>

                    <div className='mt-4 flex items-center gap-1.5'>
                      {ORDER_STEPS.map((step, index) => (
                        <span
                          key={step}
                          className={`h-1 flex-1 ${index <= currentStep ? 'bg-gray-900' : 'bg-gray-200'}`}
                        />
                      ))}
                    </div>
                    <p className='mt-1.5 text-xs text-gray-500'>{order.status}</p>

                    {order.status !== 'Delivered' && (
                      <button
                        type='button'
                        onClick={() => setTrackedOrderId(order._id)}
                        className='mt-4 w-full sm:w-auto lg:w-full bg-black text-white px-6 py-2.5 text-xs font-medium tracking-wider uppercase hover:bg-gray-800 active:bg-gray-700 transition cursor-pointer'
                      >
                        Track Order
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Track Order Modal */}
      {trackedOrder && (
        <div
          onClick={() => setTrackedOrderId(null)}
          className='fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4 py-8'
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className='bg-white w-full max-w-md max-h-full overflow-y-auto p-6 sm:p-8 shadow-lg'
          >
            <div className='flex items-start justify-between gap-4'>
              <div>
                <p className='text-lg font-medium text-gray-900'>Track Order</p>
                <p className='text-xs text-gray-500 mt-1'>#{trackedOrder._id}</p>
              </div>
              <button
                type='button'
                onClick={() => setTrackedOrderId(null)}
                aria-label='Close tracking'
                className='p-1 cursor-pointer hover:opacity-70 transition'
              >
                <img src={assets.cross_icon} alt='' className='w-3' />
              </button>
            </div>

            <div className='mt-6 flex flex-col'>
              {ORDER_STEPS.map((step, index) => {
                const completed = index <= trackedStep;
                const isLast = index === ORDER_STEPS.length - 1;

                return (
                  <div key={step} className='flex gap-3'>
                    <div className='flex flex-col items-center'>
                      <span
                        className={`w-3 h-3 rounded-full border-2 ${
                          completed ? 'bg-gray-900 border-gray-900' : 'bg-white border-gray-300'
                        }`}
                      />
                      {!isLast && (
                        <span
                          className={`w-px flex-1 my-1 min-h-7 ${
                            index < trackedStep ? 'bg-gray-900' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className='pb-5'>
                      <p className={`text-sm ${completed ? 'font-medium text-gray-900' : 'text-gray-400'}`}>
                        {step}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className='border-t border-gray-200 pt-4 mt-1 text-xs sm:text-sm text-gray-500 flex flex-col gap-1.5'>
              <p>
                Payment:{' '}
                <span className='text-gray-700'>
                  {PAYMENT_LABELS[trackedOrder.paymentMethod] || trackedOrder.paymentMethod}
                </span>
              </p>
              <p>
                Total:{' '}
                <span className='text-gray-700 font-medium'>
                  {currency}{Number(trackedOrder.amount).toFixed(2)}
                </span>
              </p>
              <p>
                Deliver to:{' '}
                <span className='text-gray-700'>
                  {trackedOrder.address?.street}
                  {trackedOrder.address?.city ? `, ${trackedOrder.address.city}` : ''}
                  {trackedOrder.address?.country ? `, ${trackedOrder.address.country}` : ''}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Orders
