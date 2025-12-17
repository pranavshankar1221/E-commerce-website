# ShopEase - E-commerce Website

A modern, full-stack e-commerce web application built with React.js frontend and Node.js backend with MongoDB database.

## 🚀 Features

- **User Authentication**: Secure login/registration with JWT tokens and password hashing
- **Product Catalog**: 24+ products across multiple categories
- **Search & Filter**: Real-time search with price and category filters
- **Shopping Cart**: Add/remove items with persistent cart state
- **Order Management**: Place orders with user authentication
- **Responsive Design**: Modern UI with animations and mobile-friendly layout
- **Category Navigation**: Browse products by Electronics, Accessories, Lifestyle, and Office categories

## 🛠️ Tech Stack

### Frontend
- React.js 19.2.0
- Vite (Build tool)
- CSS3 with modern animations
- Responsive design

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

### Clone Repository
```bash
git clone https://github.com/pranavshankar1221/E-commerce-website.git
cd E-commerce-website
```

### Backend Setup
```bash
cd Backend
npm install
```

Create `.env` file in Backend directory (copy from .env.example):
```bash
cp Backend/.env.example Backend/.env
```

Then update the values:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
```

Start backend server:
```bash
npm run dev
```

### Frontend Setup
```bash
cd website
npm install
npm run dev
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product (admin)

### Orders
- `POST /api/orders` - Create order (authenticated)
- `GET /api/orders` - Get user orders (authenticated)

## 📱 Usage

1. **Register/Login**: Create account or login with existing credentials
2. **Browse Products**: View products by category or search
3. **Filter & Sort**: Use search bar and filters to find products
4. **Add to Cart**: Click "Add to Cart" on desired products
5. **Checkout**: Review cart and place order
6. **Order History**: View past orders in user dashboard

## 🎨 UI Features

- **Modern Design**: Glass-morphism effects with gradient backgrounds
- **Animations**: Smooth transitions and hover effects
- **Category Cards**: Visual category navigation with icons
- **Product Cards**: Enhanced cards with ratings and quick actions
- **Search Interface**: Real-time search with visual feedback
- **Responsive Layout**: Works on desktop, tablet, and mobile

## 📁 Project Structure

```
webapp/
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
└── website/
    ├── src/
    │   ├── components/
    │   ├── App.jsx
    │   └── main.jsx
    ├── public/
    └── package.json
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes
- Input validation
- CORS configuration

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on hosting platform
2. Update MONGO_URI for production database
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build production version: `npm run build`
2. Deploy to Netlify, Vercel, or similar platforms
3. Update API endpoints to production URLs

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Pranav Shankar**
- GitHub: [@pranavshankar1221](https://github.com/pranavshankar1221)

## 🙏 Acknowledgments

- React.js community
- MongoDB documentation
- Express.js framework
- Modern CSS techniques and animations