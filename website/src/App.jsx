import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Login from "./components/Login";
import Register from "./components/Register";
import SearchFilter from "./components/SearchFilter";
import Categories from "./components/Categories";


const productsData = [
  { id: 1, name: "Wireless Headphones", price: 1999, image: "https://media.istockphoto.com/id/1412240771/photo/headphones-on-white-background.jpg?s=612x612&w=0&k=20&c=DwpnlOcMzclX8zJDKOMSqcXdc1E7gyGYgfX5Xr753aQ=" },
  { id: 2, name: "Smart Watch", price: 2999, image: "https://www.fastrack.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw803d2a14/images/Fastrack/Catalog/38149WM01_1.jpg?sw=600&sh=600"},
  { id: 3, name: "Running Shoes", price: 2499, image: "https://5.imimg.com/data5/SELLER/Default/2023/7/323356025/UR/EQ/WS/192140499/safeimagekit-resized-img-3--500x500.png" },
  { id: 4, name: "Travel Backpack", price: 1499, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnQOjVz62_GoOXa8_-tUIyf3Foqcnm2fnKeA&s" },
  { id: 5, name: "Smartphone", price: 15999, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop" },
  { id: 6, name: "Laptop", price: 45999, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop" },
  { id: 7, name: "Bluetooth Speaker", price: 3499, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop" },
  { id: 8, name: "Gaming Mouse", price: 2799, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop" },
  { id: 9, name: "Mechanical Keyboard", price: 4999, image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=500&fit=crop" },
  { id: 10, name: "Wireless Earbuds", price: 1299, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop" },
  { id: 11, name: "Tablet", price: 18999, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop" },
  { id: 12, name: "Fitness Tracker", price: 3999, image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&h=500&fit=crop" },
  { id: 13, name: "Portable Charger", price: 899, image: "https://images.unsplash.com/photo-1609592806596-4d8b5b1d7f77?w=500&h=500&fit=crop" },
  { id: 14, name: "Webcam HD", price: 2199, image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=500&fit=crop" },
  { id: 15, name: "USB-C Hub", price: 1599, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop" },
  { id: 16, name: "Monitor 24 inch", price: 12999, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop" },
  { id: 17, name: "Desk Lamp LED", price: 1899, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop" },
  { id: 18, name: "Coffee Mug Smart", price: 2499, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop" },
  { id: 19, name: "Phone Case", price: 599, image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&h=500&fit=crop" },
  { id: 20, name: "Sunglasses", price: 1799, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop" },
  { id: 21, name: "Water Bottle", price: 799, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop" },
  { id: 22, name: "Notebook Set", price: 999, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop" },
  { id: 23, name: "Desk Organizer", price: 1299, image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500&h=500&fit=crop" },
  { id: 24, name: "Plant Pot", price: 699, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop" }
];


function App() {
const [cart, setCart] = useState([]);
const [user, setUser] = useState(null);
const [showLogin, setShowLogin] = useState(true);
const [loading, setLoading] = useState(true);
const [filteredProducts, setFilteredProducts] = useState(productsData);
const [selectedCategory, setSelectedCategory] = useState("all");

// Check for existing user session on app load
useEffect(() => {
const token = localStorage.getItem("token");
const savedUser = localStorage.getItem("user");

if (token && savedUser) {
try {
setUser(JSON.parse(savedUser));
} catch (error) {
localStorage.removeItem("token");
localStorage.removeItem("user");
}
}
setLoading(false);
}, []);


const addToCart = (product) => {
const exists = cart.find(item => item.id === product.id);
if (exists) {
setCart(cart.map(item =>
item.id === product.id ? { ...item, qty: item.qty + 1 } : item
));
} else {
setCart([...cart, { ...product, qty: 1 }]);
}
};


const removeFromCart = (id) => {
setCart(cart.filter(item => item.id !== id));
};

const handleLogin = (userData) => {
setUser(userData);
};

const handleLogout = () => {
localStorage.removeItem("token");
localStorage.removeItem("user");
setUser(null);
setCart([]);
};


if (loading) {
return <div className="loading">Loading...</div>;
}

if (!user) {
return (
<div className="app">
{showLogin ? (
<Login onLogin={handleLogin} switchToRegister={() => setShowLogin(false)} />
) : (
<Register switchToLogin={() => setShowLogin(true)} />
)}
</div>
);
}

return (
<>
<Navbar cartCount={cart.length} user={user} onLogout={handleLogout} />
<div className="main-content">
<Categories onCategorySelect={setSelectedCategory} selectedCategory={selectedCategory} />
<SearchFilter 
products={productsData} 
onFilteredProducts={setFilteredProducts}
selectedCategory={selectedCategory}
/>
<div className="product-count">
Showing <span>{filteredProducts.length}</span> of <span>{productsData.length}</span> products
</div>
<div className="container">
<ProductList products={filteredProducts} addToCart={addToCart} />
<Cart cart={cart} removeFromCart={removeFromCart} />
</div>
</div>
</>
);
}


export default App;