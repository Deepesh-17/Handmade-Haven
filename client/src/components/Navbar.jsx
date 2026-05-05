import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Navbar() {
 const { user, logout } = useAuth();
 const { cartCount } = useCart();
 const navigate = useNavigate();
 const [menuOpen, setMenuOpen] = useState(false);

 const handleLogout = () => {
 logout();
 navigate('/');
 setMenuOpen(false);
 };

 return (
 <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100 shadow-sm">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <div className="flex items-center justify-between h-16">
 {/* Logo */}
 <Link to="/" className="flex items-center gap-2 group">
 <span className="text-2xl group-hover:animate-bounce transition-all"></span>
 <div>
 <span className="font-display text-xl font-bold text-pink-700 leading-none block">
 Handmade Haven
 </span>
 <span className="text-[10px] text-pink-400 font-medium tracking-widest uppercase leading-none">
 Made with love
 </span>
 </div>
 </Link>

 {/* Desktop Nav */}
 <div className="hidden md:flex items-center gap-6">
 <Link to="/products" className="nav-link">Shop</Link>
 {user && (
 <>
 <Link to="/custom-order" className="nav-link">Custom Order </Link>
 <Link to="/orders" className="nav-link">My Orders</Link>
 </>
 )}
 {user?.isAdmin && (
 <Link to="/admin" className="nav-link text-purple-600 hover:text-purple-800">
 Admin
 </Link>
 )}
 </div>

 {/* Right Actions */}
 <div className="flex items-center gap-3">
 {/* Cart */}
 <Link
 to="/cart"
 id="nav-cart-btn"
 className="relative p-2 rounded-full hover:bg-pink-50 transition-colors"
 title="Cart"
 >
 <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
 d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
 </svg>
 {cartCount > 0 && (
 <span className="absolute -top-1 -right-1 bg-pink-400 text-white text-xs
 rounded-full w-5 h-5 flex items-center justify-center font-bold
 animate-bounce">
 {cartCount}
 </span>
 )}
 </Link>

 {/* Auth */}
 {user ? (
 <div className="relative">
 <button
 id="nav-user-menu-btn"
 onClick={() => setMenuOpen(!menuOpen)}
 className="flex items-center gap-2 pl-3 pr-4 py-2 rounded-full
 bg-pink-50 hover:bg-pink-100 transition-colors"
 >
 <div className="w-7 h-7 rounded-full bg-pink-200 flex items-center justify-center text-pink-800 font-bold text-sm">
 {user.name.charAt(0).toUpperCase()}
 </div>
 <span className="text-sm font-medium text-gray-700 hidden sm:block max-w-[100px] truncate">
 {user.name}
 </span>
 <svg className={`w-4 h-4 text-gray-500 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
 fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
 </svg>
 </button>

 {menuOpen && (
 <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-card-hover
 border border-pink-50 py-2 z-50">
 <div className="px-4 py-2 border-b border-pink-50">
 <p className="text-xs text-gray-400">Signed in as</p>
 <p className="text-sm font-semibold text-gray-700 truncate">{user.email}</p>
 </div>
 {user.isAdmin && (
 <Link
 to="/admin"
 onClick={() => setMenuOpen(false)}
 className="flex items-center gap-2 px-4 py-2 text-sm text-purple-700
 hover:bg-purple-50 transition-colors"
 >
 Admin Dashboard
 </Link>
 )}
 <Link
 to="/orders"
 onClick={() => setMenuOpen(false)}
 className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700
 hover:bg-pink-50 transition-colors"
 >
 My Orders
 </Link>
 <button
 id="nav-logout-btn"
 onClick={handleLogout}
 className="flex items-center gap-2 px-4 py-2 text-sm text-red-600
 hover:bg-red-50 transition-colors w-full text-left"
 >
 Sign Out
 </button>
 </div>
 )}
 </div>
 ) : (
 <div className="flex items-center gap-2">
 <Link to="/login" id="nav-login-btn" className="btn-secondary text-xs px-4 py-2">
 Sign In
 </Link>
 <Link to="/register" id="nav-register-btn" className="btn-primary text-xs px-4 py-2">
 Join Us
 </Link>
 </div>
 )}

 {/* Mobile Menu Toggle */}
 <button
 className="md:hidden p-2 rounded-full hover:bg-pink-50 transition-colors"
 onClick={() => setMenuOpen(!menuOpen)}
 >
 <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
 d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
 </svg>
 </button>
 </div>
 </div>

 {/* Mobile Menu */}
 {menuOpen && (
 <div className="md:hidden pb-4 pt-2 border-t border-pink-50 flex flex-col gap-2">
 <Link to="/products" onClick={() => setMenuOpen(false)}
 className="px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-xl transition-colors">
 ️ Shop
 </Link>
 {user && (
 <>
 <Link to="/custom-order" onClick={() => setMenuOpen(false)}
 className="px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-xl transition-colors">
 Custom Order
 </Link>
 <Link to="/orders" onClick={() => setMenuOpen(false)}
 className="px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-xl transition-colors">
 My Orders
 </Link>
 </>
 )}
 {user?.isAdmin && (
 <Link to="/admin" onClick={() => setMenuOpen(false)}
 className="px-4 py-2 text-purple-700 hover:bg-purple-50 rounded-xl transition-colors">
 Admin
 </Link>
 )}
 {user && (
 <button onClick={handleLogout}
 className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors text-left">
 Sign Out
 </button>
 )}
 </div>
 )}
 </div>
 </nav>
 );
}
