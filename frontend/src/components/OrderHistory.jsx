import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import orderService from '../services/orderService';
import '../styles/OrderHistory.css';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    if (token) {
      orderService
        .getUserOrders(token)
        .then((res) => {
          setOrders(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [token]);

  if (loading) return <div className="loading">Loading orders...</div>;
  if (!token) return <div className="no-auth">Please login to view orders</div>;
  if (orders.length === 0) return <div className="no-orders">No orders yet</div>;

  return (
    <div className="order-history">
      <h2>Order History</h2>
      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <div className="order-header">
            <span>Order #{order._id.substring(0, 8)}</span>
            <span className={`status ${order.status}`}>{order.status}</span>
          </div>
          <div className="order-items">
            {order.products.map((item, idx) => (
              <div key={idx}>
                {item.productId?.name || 'Product'} x {item.quantity}
              </div>
            ))}
          </div>
          <div className="order-total">Total: ₹{order.totalAmount.toFixed(2)}</div>
          <div className="order-date">
            {new Date(order.createdAt).toLocaleDateString()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderHistory;
