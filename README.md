# 🛍️ Shopsphere - MERN E-Commerce Platform

[![MongoDB](https://img.shields.io/badge/MongoDB-4.4+-green.svg)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.18+-blue.svg)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![Node](https://img.shields.io/badge/Node-16+-green.svg)](https://nodejs.org/)

A full-stack e-commerce application built with the MERN stack, featuring user authentication, product management, shopping cart functionality, and order processing. Perfect for learning full-stack development and building production-ready applications.

## ✨ Features

- 🔐 **User Authentication** - Secure JWT-based authentication with bcrypt password hashing
- 🛍️ **Product Catalog** - Browse products with images, descriptions, pricing, and stock levels
- 🛒 **Shopping Cart** - Real-time cart updates with Context API state management
- 📦 **Order Management** - Complete order lifecycle with status tracking
- 👨‍💼 **Admin Dashboard** - CRUD operations for products and order management
- 🎨 **Responsive Design** - Beautiful gradient UI with modern CSS
- 🔒 **Role-Based Access** - Separate user and admin privileges
- 🌐 **RESTful API** - Clean API architecture with proper error handling

## 📁 Project Structure

```
Shopsphere/
├── backend/               # Node.js + Express API
│   ├── config/           # Database configuration
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Auth & error handling
│   └── server.js         # Entry point
│
└── frontend/             # React + Vite
    ├── src/
    │   ├── components/   # Reusable components
    │   ├── pages/        # Page components
    │   ├── services/     # API service layer
    │   ├── context/      # React Context (Auth, Cart)
    │   └── styles/       # CSS files
    └── index.html        # HTML template
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd Shopsphere
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   ```

   Configure `.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/shopsphere
   JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:5173`

## 🎯 Usage

1. Open `http://localhost:5173` in your browser
2. Register a new account
3. Browse products (you'll need to add some via API or seed script)
4. Add products to cart
5. Proceed to checkout

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (Admin only)

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router v6
- Axios
- Vite
- CSS3 (Gradient UI)

**Backend:**
- Node.js
- Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## 🔐 Environment Variables

**Backend (.env):**
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend (.env.local):**
```env
VITE_API_URL=http://localhost:5000/api
```

## 📝 Seeding Sample Data

Run the seed script to populate the database with 10 sample products and test users:

```bash
cd backend
npm run seed
```

**Test Credentials:**
- Admin: `admin@shopsphere.com` / `admin123`
- User: `user@test.com` / `test123`

This will add sample products including headphones, smartwatches, keyboards, and more!

## 🎨 Features Highlights

- **Context API** for state management (Auth & Cart)
- **Protected Routes** for authenticated users
- **Real-time cart updates**
- **Responsive design** with modern gradients
- **Form validation**
- **Error handling** on both frontend and backend

## 📦 Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🐛 Troubleshooting

**MongoDB Connection Failed:**
- Make sure MongoDB is running
- Check your MONGODB_URI in `.env`
- For MongoDB Atlas, ensure your IP is whitelisted

**CORS Errors:**
- Verify FRONTEND_URL in backend `.env` matches your frontend URL
- Check if both servers are running

**Port Already in Use:**
- Change PORT in backend `.env`
- Or kill the process using that port

## 🚧 What I Learned

- Full-stack application architecture and API design
- JWT authentication and authorization patterns
- MongoDB schema design and Mongoose ODM
- React Context API for state management
- Security best practices (bcrypt, CORS, protected routes)
- RESTful API development with Express
- Frontend-backend integration with Axios

## 🔮 Future Enhancements

- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Product search and advanced filtering
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Email notifications for orders
- [ ] Admin analytics dashboard
- [ ] Image upload with cloud storage
- [ ] Product recommendations

## 📄 License

MIT License - feel free to use this project for learning and portfolio purposes.

## 👨‍💻 Developer

**Harsh Naik**  
[GitHub](https://github.com/HarshNaik081) | [LinkedIn]([https://linkedin.com/in/](https://www.linkedin.com/in/harsh-naik-423211287/))

Built with ❤️ using MERN Stack

---

## 📚 Additional Documentation

For detailed technical documentation and interview preparation, see [MONGODB_SETUP.md](MONGODB_SETUP.md) for MongoDB configuration guide.
