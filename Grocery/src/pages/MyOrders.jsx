import React, { useEffect, useState } from 'react'
import { useAppcontext } from '../context/AppContext'
import { dummyOrders } from '../assets/assets'

const MyOrders = () => {
  const [myorders, setMyOrders] = useState([])
  const { currency } = useAppcontext()

  const fetchMyOrders = async () => {
    setMyOrders(dummyOrders)
  }

  useEffect(() => {
    fetchMyOrders()
  }, [])

  return (
    <div className='mt-16 pb-16 px-4 md:px-10'>

      {/* Title */}
      <div className='flex flex-col items-start mb-8'>
        <p className='text-2xl font-medium uppercase'>My Orders</p>
        <div className='w-16 h-0.5 bg-primary rounded-full'></div>
      </div>

      {/* Orders */}
      {myorders.map((order, index) => (
        <div key={index} className='border border-gray-300 rounded-lg mb-10 p-5 max-w-4xl'>

          {/* Order Info */}
          <div className='flex flex-col md:flex-row justify-between text-gray-500 text-sm md:text-base mb-4'>
            <span><b>Order ID:</b> {order._id}</span>
            <span><b>Payment:</b> {order.paymentType}</span>
            <span><b>Total:</b> {currency}{order.amount}</span>
          </div>

          {/* Items */}
          {order.items.map((item, i) => (
            <div key={i} className='flex items-center gap-4 border-t pt-4 mt-4'>

              {/* Image */}
              <img
                src={item.product.image[0]}
                alt=""
                className='w-16 h-16 object-cover border rounded'
              />

              {/* Details */}
              <div className='flex-1'>
                <p className='font-medium'>{item.product.name}</p>
                <p className='text-gray-500 text-sm'>
                  Qty: {item.quantity}
                </p>
              </div>

              {/* Price */}
              <p className='text-sm font-medium'>
                {currency}{item.product.offerPrice * item.quantity}
              </p>

              {/* Status */}
              <span className='text-green-500 text-sm'>
                {order.status || "Delivered"}    
              </span>
              <span className='text-green-500 text-sm'>
                 Date:{ new Date(order.createdAt).toLocaleDateString()}    
              </span>
            </div>
          ))}

        </div>
      ))}
    </div>
  )
}

export default MyOrders