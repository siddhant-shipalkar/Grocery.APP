import React, { useEffect, useState } from 'react'
import { useAppcontext } from '../../context/AppContext'
import { assets, dummyOrders } from '../../assets/assets';

const Orders = () => {

  const { currency } = useAppcontext();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(dummyOrders);
  }, []);

  return (
    <div className='no-scrollbar flex-1 h-[95vh] overflow-y-auto'>
      <div className="md:p-10 p-4 space-y-6">

        <h2 className="text-xl font-semibold">Orders List</h2>

        {orders.map((order, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center gap-6 justify-between p-5 w-full max-w-5xl mx-auto rounded-md border border-gray-300"
          >

            {/* LEFT - ITEMS */}
            <div className="flex gap-4 items-start w-full md:w-1/3">
              <img
                className="w-12 h-12 object-cover"
                src={assets.box_icon}
                alt="box"
              />

              <div>
                {order.items.map((item, i) => (
                  <p key={i} className="font-medium text-sm">
                    {item.product.name} { " "}
                    <span className='text-primary'> x {item.quantity}</span>
                  </p>
                ))}
              </div>
            </div>

            {/* ADDRESS */}
            <div className="text-sm text-gray-600 w-full md:w-1/3">
              <p className='font-medium text-black'>
                {order.address.firstName} {order.address.lastName}
              </p>
              <p>
                {order.address.street}, {order.address.city},{" "}
                {order.address.state}, {order.address.zipcode},{" "}
                {order.address.country}
              </p>
              <p>{order.address.phone}</p>
            </div>

            {/* AMOUNT */}
            <div className="text-lg font-semibold text-center md:w-1/6">
              {currency}{order.amount}
            </div>

            {/* STATUS */}
            <div className="text-sm text-gray-600 text-center md:w-1/4">
              <p>Method: {order.paymentType}</p>
              <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <p>
                Payment:{" "}
                <span className={order.isPaid ? "text-green-600" : "text-red-500"}>
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Orders;  