import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_URL}/products`;

const productService = {
  getAllProducts: () => axios.get(API_URL),

  getProductById: (id) => axios.get(`${API_URL}/${id}`),

  createProduct: (product, token) =>
    axios.post(API_URL, product, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateProduct: (id, product, token) =>
    axios.put(`${API_URL}/${id}`, product, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  deleteProduct: (id, token) =>
    axios.delete(`${API_URL}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
};

export default productService;
