import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Skeleton } from '@mui/material';
import { getUserOrders } from '../../store/actions';

const Orders = () => {
  const dispatch = useDispatch();
  const { userOrders } = useSelector((state) => state.order);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  useEffect(() => {
    dispatch(getUserOrders());
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="py-10 px-4">
        <Skeleton height={400} />
      </div>
    );
  }

  return (
    <div className="py-10 px-4 lg:px-14 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-semibold mb-6 text-center">My Orders</h1>
        
        {errorMessage && (
          <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded mb-4">
            <p className="font-semibold">Error:</p>
            <p>{errorMessage}</p>
          </div>
        )}

        {!userOrders || userOrders.length === 0 ? (
          <div className="p-8 bg-gray-100 rounded-lg text-center">
            <p className="text-gray-600 text-lg">No orders found. Start shopping!</p>
          </div>
        ) : (
          <div className="space-y-4">
          {userOrders.map((order) => {
            // Extract product names from order items
            const productNames = order?.orderItems?.map(item => item?.product?.productName || item?.productName).join(', ') || 'N/A';
            
            return (
            <div key={order?.id || order?.orderId} className="border rounded-lg shadow-sm p-4 hover:shadow-md transition">
              <div className="grid grid-cols-1 gap-4 mb-2">
                <div>
                  <p className="text-gray-500 text-sm">Products</p>
                  <p className="font-semibold text-sm line-clamp-2">{productNames}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                <div>
                  <p className="text-gray-500 text-sm">Order ID</p>
                  <p className="font-semibold">{order?.id || order?.orderId}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Date</p>
                  <p className="font-semibold">
                    {order?.createdAt ? new Date(order.createdAt).toLocaleDateString() : 
                     order?.orderDate ? order.orderDate : 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Total</p>
                  <p className="font-semibold">₹{(order?.totalPrice || order?.totalAmount || 0).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Status</p>
                  <p className={`font-semibold px-2 py-1 rounded text-sm w-fit ${
                    order?.orderStatus?.includes('Accepted') || order?.orderStatus === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                    order?.orderStatus?.includes('Pending') || order?.orderStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                    order?.orderStatus?.includes('Cancelled') || order?.orderStatus === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order?.orderStatus}
                  </p>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}
      </div>
    </div>
  );
};

export default Orders;
