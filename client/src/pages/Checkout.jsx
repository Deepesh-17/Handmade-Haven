import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';

export default function Checkout() {
 const { items, cartTotal, clearCart } = useCart();
 const { user } = useAuth();
 const navigate = useNavigate();

 const [form, setForm] = useState({
 fullName: user?.name || '',
 phone: '',
 addressLine1: '',
 addressLine2: '',
 city: '',
 state: '',
 pincode: '',
 });
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 if (items.length === 0) {
 return (
 <div className="page-bg min-h-screen flex items-center justify-center">
 <div className="text-center">
 <p className="text-6xl mb-4"></p>
 <h2 className="text-2xl font-display font-bold text-gray-700 mb-4">Cart is empty</h2>
 <Link to="/products" className="btn-primary">Shop Now</Link>
 </div>
 </div>
 );
 }

 const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 setLoading(true);
 try {
 const orderItems = items.map((item) => ({
 product: item._id,
 quantity: item.quantity,
 price: item.price,
 name: item.name,
 image: item.image,
 }));

 await orderService.placeOrder({
 items: orderItems,
 totalAmount: cartTotal,
 shippingAddress: form,
 paymentMethod: 'Cash on Delivery',
 });

 clearCart();
 navigate('/orders?success=true');
 } catch (err) {
 setError(err.response?.data?.message || 'Failed to place order. Please try again.');
 } finally {
 setLoading(false);
 }
 };

 return (
 <div className="page-bg">
 <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <h1 className="text-3xl font-display font-bold text-gray-800 mb-8">Checkout ️</h1>

 <div className="grid lg:grid-cols-3 gap-8">
 {/* Shipping Form */}
 <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">
 <div className="section-card">
 <h2 className="font-display font-bold text-gray-700 text-xl mb-5">
 Shipping Details
 </h2>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div className="sm:col-span-2">
 <label className="input-label" htmlFor="fullName">Full Name</label>
 <input id="fullName" name="fullName" className="input-field"
 value={form.fullName} onChange={handleChange} required placeholder="Jane Doe" />
 </div>
 <div className="sm:col-span-2">
 <label className="input-label" htmlFor="phone">Phone Number</label>
 <input id="phone" name="phone" className="input-field" type="tel"
 value={form.phone} onChange={handleChange} required placeholder="9876543210" />
 </div>
 <div className="sm:col-span-2">
 <label className="input-label" htmlFor="addressLine1">Address Line 1</label>
 <input id="addressLine1" name="addressLine1" className="input-field"
 value={form.addressLine1} onChange={handleChange} required
 placeholder="House/Flat No., Street Name" />
 </div>
 <div className="sm:col-span-2">
 <label className="input-label" htmlFor="addressLine2">Address Line 2 <span className="text-gray-400 font-normal">(optional)</span></label>
 <input id="addressLine2" name="addressLine2" className="input-field"
 value={form.addressLine2} onChange={handleChange}
 placeholder="Landmark, Area" />
 </div>
 <div>
 <label className="input-label" htmlFor="city">City</label>
 <input id="city" name="city" className="input-field"
 value={form.city} onChange={handleChange} required placeholder="Mumbai" />
 </div>
 <div>
 <label className="input-label" htmlFor="state">State</label>
 <input id="state" name="state" className="input-field"
 value={form.state} onChange={handleChange} required placeholder="Maharashtra" />
 </div>
 <div>
 <label className="input-label" htmlFor="pincode">Pincode</label>
 <input id="pincode" name="pincode" className="input-field"
 value={form.pincode} onChange={handleChange} required placeholder="400001" />
 </div>
 </div>
 </div>

 {/* Payment */}
 <div className="section-card">
 <h2 className="font-display font-bold text-gray-700 text-xl mb-4"> Payment</h2>
 <div className="flex items-center gap-4 bg-mint/50 rounded-2xl px-5 py-4">
 <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-xl">
 
 </div>
 <div>
 <p className="font-semibold text-gray-700">Cash on Delivery</p>
 <p className="text-xs text-gray-500">Pay when your order arrives at your door</p>
 </div>
 <div className="ml-auto w-5 h-5 rounded-full bg-green-400 flex items-center justify-center">
 <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
 <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
 </svg>
 </div>
 </div>
 </div>

 {error && (
 <p className="text-red-500 text-sm bg-red-50 rounded-2xl px-4 py-3">{error}</p>
 )}

 <button
 id="checkout-place-order-btn"
 type="submit"
 disabled={loading}
 className="btn-primary w-full py-4 text-base disabled:opacity-60"
 >
 {loading ? ' Placing Order...' : ' Place Order'}
 </button>
 </form>

 {/* Order Summary */}
 <div>
 <div className="section-card sticky top-24">
 <h2 className="font-display font-bold text-gray-800 text-lg mb-4">Order Summary</h2>
 <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
 {items.map((item) => (
 <div key={item._id} className="flex justify-between text-sm text-gray-600">
 <span className="truncate max-w-[150px]">{item.name} × {item.quantity}</span>
 <span className="font-medium">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
 </div>
 ))}
 </div>
 <div className="border-t border-pink-50 pt-3">
 <div className="flex justify-between font-bold text-gray-800">
 <span>Total</span>
 <span className="text-pink-600 text-xl">₹{cartTotal.toLocaleString('en-IN')}</span>
 </div>
 <p className="text-xs text-gray-400 mt-1">Cash on Delivery • Free shipping</p>
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
}
