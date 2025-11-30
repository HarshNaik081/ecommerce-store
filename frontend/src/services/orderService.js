import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/orders`;

const orderService = {
  createOrder: (orderData, token) =>
    axios.post(API_URL, orderData, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  getUserOrders: (token) =>
    axios.get(API_URL, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  getOrderById: (id, token) =>
    axios.get(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateOrderStatus: (id, status, token) =>
    axios.put(
      `${API_URL}/${id}`,
      { status },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    ),
};

export default orderService;
