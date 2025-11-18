# 🍕 Food Order Website

A full-stack food ordering web application built with the MERN stack (MongoDB, Express.js, React, Node.js). This project includes a customer-facing website for ordering food, a backend API server, and an admin panel for managing the restaurant operations.

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)
## UI
<img width="2846" height="1444" alt="image" src="https://github.com/user-attachments/assets/96e70535-c8b3-46c2-864d-758fdcbf8740" />
<img width="2845" height="1447" alt="image" src="https://github.com/user-attachments/assets/297bb8f5-e20b-487f-8d0c-7cdf72f45a2f" />
<img width="2845" height="1273" alt="image" src="https://github.com/user-attachments/assets/caa63189-d553-4224-97a8-40a7e0036ef3" />
<img width="2847" height="1443" alt="image" src="https://github.com/user-attachments/assets/5d8d53e5-9883-40a1-a5bb-dcf2be0e5460" />
<img width="2850" height="1443" alt="image" src="https://github.com/user-attachments/assets/d4ef8017-ad39-44d7-924b-6ec8ee50db08" />
## ✨ Features

### Customer Features (Frontend)
- 🏠 **Home Page**: Browse through available food items with category filtering
- 🔍 **Explore Menu**: Search and filter food items by categories
- 🛒 **Shopping Cart**: Add, remove, and manage items in the cart
- 👤 **User Authentication**: Sign up and login functionality with JWT tokens
- 💳 **Order Placement**: Checkout with Stripe payment integration
- 📱 **Responsive Design**: Mobile-friendly interface

### Admin Features (AdminPanel)
- ➕ **Add Items**: Add new food items with images, descriptions, and pricing
- 📋 **List Items**: View and manage all food items in the database
- 📦 **Order Management**: View and manage customer orders
- 🔔 **Real-time Notifications**: Toast notifications for actions using react-toastify

### Backend Features
- 🔐 **User Authentication**: JWT-based authentication with bcrypt password hashing
- 📦 **Food Management**: CRUD operations for food items
- 🛒 **Cart Management**: Add, remove, and update cart items
- 📋 **Order Processing**: Handle order placement and tracking
- 💰 **Payment Integration**: Stripe payment processing
- 📁 **File Upload**: Multer for handling image uploads
- ✅ **Input Validation**: Validator.js for data validation

## 🛠️ Technology Stack

### Frontend (Customer Website)
- **Framework**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Routing**: React Router DOM 7.6.0
- **HTTP Client**: Axios 1.10.0
- **Styling**: CSS
- **Linting**: ESLint 9.25.0

### AdminPanel
- **Framework**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Routing**: React Router DOM 7.6.3
- **HTTP Client**: Axios 1.10.0
- **Notifications**: React Toastify 11.0.5
- **Linting**: ESLint 9.30.1

### Backend (API Server)
- **Runtime**: Node.js
- **Framework**: Express.js 5.1.0
- **Database**: MongoDB with Mongoose 8.15.0
- **Authentication**: JWT (jsonwebtoken 9.0.2) + bcrypt 6.0.0
- **Payment**: Stripe 18.1.1
- **File Upload**: Multer 2.0.0
- **Validation**: Validator 13.15.0
- **Environment Variables**: dotenv 16.5.0
- **CORS**: cors 2.8.5
- **Dev Tool**: Nodemon 3.1.10

## 📁 Project Structure

```
FoodOrderWebsite/
├── Frontend/           # Customer-facing React application
│   ├── src/
│   │   ├── assets/     # Images, icons, and static files
│   │   ├── components/ # Reusable React components
│   │   │   ├── AppDownload/
│   │   │   ├── ExploreMenu/
│   │   │   ├── FoodDisplay/
│   │   │   ├── FoodItem/
│   │   │   ├── Footer/
│   │   │   ├── Header/
│   │   │   ├── LoginPopup/
│   │   │   └── Navbar/
│   │   ├── context/    # React Context for state management
│   │   ├── pages/      # Page components
│   │   │   ├── Cart/
│   │   │   ├── Home/
│   │   │   └── PlaceOrder/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── Backend/            # Express.js API server
│   ├── config/         # Configuration files
│   │   └── db.js       # Database connection
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Custom middleware
│   ├── models/         # Mongoose schemas
│   │   ├── foodModel.js
│   │   ├── orderModel.js
│   │   └── userModel.js
│   ├── routes/         # API routes
│   │   ├── cartRoute.js
│   │   ├── foodRoute.js
│   │   ├── orderRoute.js
│   │   └── userRoute.js
│   ├── uploads/        # Uploaded images
│   ├── .env.example    # Environment variables template
│   ├── server.js       # Main server file
│   └── package.json
│
└── AdminPanel/         # Admin dashboard React application
    ├── src/
    │   ├── assets/     # Images and static files
    │   ├── components/ # Reusable components
    │   │   ├── Navbar/
    │   │   └── Sidebar/
    │   ├── pages/      # Admin pages
    │   │   ├── Add/    # Add new food items
    │   │   ├── List/   # List all items
    │   │   └── Orders/ # Manage orders
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Stripe Account** (for payment processing)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/tahuudat2k4/FoodOrderWebsite.git
   cd FoodOrderWebsite
   ```

2. **Install Backend dependencies**
   ```bash
   cd Backend
   npm install
   ```

3. **Install Frontend dependencies**
   ```bash
   cd ../Frontend
   npm install
   ```

4. **Install AdminPanel dependencies**
   ```bash
   cd ../AdminPanel
   npm install
   ```

## ⚙️ Configuration

### Backend Configuration

1. Navigate to the `Backend` directory
2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Fill in your environment variables in `.env`:
   ```env
   JWT_SECRET=your_jwt_secret_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_key_here
   MONGO_URI=your_mongodb_connection_string_here
   ```

   **Environment Variables Explained:**
   - `JWT_SECRET`: Secret key for JSON Web Token authentication (use a strong, random string)
   - `STRIPE_SECRET_KEY`: Your Stripe secret API key from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
   - `MONGO_URI`: MongoDB connection string
     - For local MongoDB: `mongodb://localhost:27017/food-order-db`
     - For MongoDB Atlas: `mongodb+srv://<username>:<password>@cluster.mongodb.net/food-order-db`

### Frontend & AdminPanel Configuration

Both Frontend and AdminPanel are configured to connect to the backend API at `http://localhost:4000`. If you change the backend port, update the API URL in:
- `Frontend/src/` (check context or API configuration files)
- `AdminPanel/src/App.jsx` (line: `const url = "http://localhost:4000"`)

## 🏃 Running the Application

You need to run all three components simultaneously for the full application to work.

### 1. Start the Backend Server

```bash
cd Backend
npm run server
```

The backend will start on `http://localhost:4000`

**Expected output:**
```
Server Started on http://localhost:4000
DB Connected
```

### 2. Start the Frontend (Customer Website)

Open a new terminal:

```bash
cd Frontend
npm run dev
```

The frontend will start on `http://localhost:5173` (or another available port)

### 3. Start the AdminPanel

Open another terminal:

```bash
cd AdminPanel
npm run dev
```

The admin panel will start on `http://localhost:5174` (or another available port)

### Access the Applications

- **Customer Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5174
- **Backend API**: http://localhost:4000

## 🔌 API Endpoints

### Base URL
```
http://localhost:4000
```

### Food Routes (`/api/food`)
- `POST /api/food/add` - Add a new food item (with image upload)
- `GET /api/food/list` - Get all food items
- `POST /api/food/remove` - Remove a food item

### User Routes (`/api/user`)
- `POST /api/user/register` - Register a new user
- `POST /api/user/login` - User login

### Cart Routes (`/api/cart`)
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/cart/get` - Get user's cart

### Order Routes (`/api/order`)
- `POST /api/order/place` - Place a new order
- `POST /api/order/verify` - Verify payment
- `POST /api/order/userorders` - Get user's orders
- `GET /api/order/list` - Get all orders (admin)
- `POST /api/order/status` - Update order status (admin)

### Static Files
- `GET /images/:filename` - Access uploaded food images

## 🖼️ Screenshots

*Add screenshots of your application here once deployed*

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**tahuudat2k4**
- GitHub: [@tahuudat2k4](https://github.com/tahuudat2k4)

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the database solution
- Stripe for payment processing
- All contributors and users of this project

---

Made with ❤️ by tahuudat2k4
