import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminRoute from './components/AdminRoute';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderHistory from './pages/OrderHistory';
import CustomOrder from './pages/CustomOrder';
import Login from './pages/Login';
import Register from './pages/Register';

import AdminDashboard from './pages/admin/AdminDashboard';
import ManageProducts from './pages/admin/ManageProducts';
import AdminOrders from './pages/admin/AdminOrders';
import CustomOrdersAdmin from './pages/admin/CustomOrdersAdmin';

export default function App() {
 return (
 <AuthProvider>
 <CartProvider>
 <Router>
 <div className="flex flex-col min-h-screen">
 <Navbar />
 <main className="flex-grow">
 <Routes>
 {/* Public */}
 <Route path="/" element={<Home />} />
 <Route path="/products" element={<Products />} />
 <Route path="/products/:id" element={<ProductDetail />} />
 <Route path="/cart" element={<Cart />} />
 <Route path="/login" element={<Login />} />
 <Route path="/register" element={<Register />} />

 {/* Protected / User */}
 <Route path="/checkout" element={<Checkout />} />
 <Route path="/orders" element={<OrderHistory />} />
 <Route path="/custom-order" element={<CustomOrder />} />

 {/* Admin */}
 <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
 <Route path="/admin/products" element={<AdminRoute><ManageProducts /></AdminRoute>} />
 <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
 <Route path="/admin/custom-orders" element={<AdminRoute><CustomOrdersAdmin /></AdminRoute>} />

 <Route path="*" element={<Navigate to="/" replace />} />
 </Routes>
 </main>
 <Footer />
 </div>
 </Router>
 </CartProvider>
 </AuthProvider>
 );
}
