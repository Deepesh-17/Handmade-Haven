import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

export default function Cart() {
 const { items, cartTotal, clearCart } = useCart();

 if (items.length === 0) {
 return (
 <div className="page-bg min-h-screen flex items-center justify-center">
 <div className="text-center">
 <p className="text-8xl mb-6 animate-bounce"></p>
 <h2 className="text-3xl font-display font-bold text-gray-800 mb-3">
 Your cart is empty
 </h2>
 <p className="text-gray-500 mb-8">
 Looks like you haven't added anything yet. Let's fix that! 
 </p>
 <Link to="/products" id="cart-shop-btn" className="btn-primary text-base px-8 py-3">
 Start Shopping
 </Link>
 </div>
 </div>
 );
 }

 return (
 <div className="page-bg">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">Your Cart </h1>
 <p className="text-gray-500 text-sm mb-8">
 {items.length} {items.length === 1 ? 'item' : 'items'} — all made with love
 </p>

 <div className="grid lg:grid-cols-3 gap-8">
 {/* Cart Items */}
 <div className="lg:col-span-2 section-card">
 <div className="flex items-center justify-between mb-4 pb-4 border-b border-pink-50">
 <h2 className="font-semibold text-gray-700">Items</h2>
 <button
 id="cart-clear-btn"
 onClick={clearCart}
 className="text-xs text-red-400 hover:text-red-600 transition-colors"
 >
 Clear all
 </button>
 </div>
 {items.map((item) => <CartItem key={item._id} item={item} />)}
 </div>

 {/* Order Summary */}
 <div>
 <div className="section-card sticky top-24">
 <h2 className="font-display font-bold text-gray-800 text-xl mb-5">
 Order Summary
 </h2>
 <div className="space-y-3 mb-5">
 {items.map((item) => (
 <div key={item._id} className="flex justify-between text-sm text-gray-600">
 <span className="truncate max-w-[140px]">{item.name} × {item.quantity}</span>
 <span className="font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
 </div>
 ))}
 </div>
 <div className="border-t border-pink-50 pt-4 mb-6">
 <div className="flex justify-between font-bold text-lg text-gray-800">
 <span>Total</span>
 <span className="text-pink-600">₹{cartTotal.toLocaleString('en-IN')}</span>
 </div>
 <p className="text-xs text-gray-400 mt-1">Cash on Delivery • No hidden charges</p>
 </div>
 <Link to="/checkout" id="cart-checkout-btn" className="btn-primary w-full text-center block py-3 text-base">
 Proceed to Checkout →
 </Link>
 <Link to="/products" className="block text-center text-sm text-pink-600 hover:text-pink-800 mt-3 transition-colors">
 ← Continue Shopping
 </Link>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
}
