import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { orderService } from '../services/orderService';

const STATUS_CONFIG = {
 pending: { badge: 'badge-pending', icon: '', label: 'Pending' },
 processing: { badge: 'badge-processing', icon: '', label: 'Processing' },
 shipped: { badge: 'badge-shipped', icon: '', label: 'Shipped' },
 delivered: { badge: 'badge-delivered', icon: '', label: 'Delivered' },
};

export default function OrderHistory() {
 const [orders, setOrders] = useState([]);
 const [loading, setLoading] = useState(true);
 const [searchParams] = useSearchParams();
 const justPlaced = searchParams.get('success') === 'true';

 useEffect(() => {
 orderService.getMyOrders()
 .then(({ data }) => { setOrders(data); setLoading(false); })
 .catch(() => setLoading(false));
 }, []);

 return (
 <div className="page-bg">
 <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 {/* Success banner */}
 {justPlaced && (
 <div className="bg-green-50 border border-green-200 text-green-700 rounded-2xl
 px-6 py-4 mb-8 flex items-center gap-3">
 <span className="text-2xl"></span>
 <div>
 <p className="font-semibold">Order Placed Successfully!</p>
 <p className="text-sm text-green-600">
 Thank you! Your handmade item will be crafted with love and delivered soon.
 </p>
 </div>
 </div>
 )}

 <h1 className="text-3xl font-display font-bold text-gray-800 mb-8">My Orders </h1>

 {loading ? (
 <div className="space-y-4">
 {[...Array(3)].map((_, i) => (
 <div key={i} className="skeleton h-40 rounded-3xl" />
 ))}
 </div>
 ) : orders.length === 0 ? (
 <div className="text-center py-20">
 <p className="text-6xl mb-4"></p>
 <h2 className="text-2xl font-display font-bold text-gray-700 mb-3">No orders yet</h2>
 <p className="text-gray-400 mb-6">Your orders will appear here once you shop!</p>
 <Link to="/products" className="btn-primary">Start Shopping</Link>
 </div>
 ) : (
 <div className="space-y-5">
 {orders.map((order) => {
 const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
 return (
 <div key={order._id} className="section-card">
 {/* Order header */}
 <div className="flex items-start justify-between mb-4">
 <div>
 <p className="text-xs text-gray-400 mb-1">Order ID</p>
 <p className="font-mono text-sm text-gray-600">#{order._id.slice(-8).toUpperCase()}</p>
 </div>
 <div className="text-right">
 <span className={cfg.badge}>
 {cfg.icon} {cfg.label}
 </span>
 <p className="text-xs text-gray-400 mt-1">
 {new Date(order.createdAt).toLocaleDateString('en-IN', {
 day: 'numeric', month: 'short', year: 'numeric'
 })}
 </p>
 </div>
 </div>

 {/* Items */}
 <div className="space-y-2 mb-4">
 {order.items.map((item, idx) => (
 <div key={idx} className="flex items-center gap-3">
 <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-lg flex-shrink-0">
 
 </div>
 <div className="flex-1 min-w-0">
 <p className="text-sm font-medium text-gray-700 truncate">{item.name}</p>
 <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
 </div>
 <p className="text-sm font-semibold text-gray-700">
 ₹{(item.price * item.quantity).toLocaleString('en-IN')}
 </p>
 </div>
 ))}
 </div>

 {/* Footer */}
 <div className="flex items-center justify-between pt-4 border-t border-pink-50">
 <span className="text-xs text-gray-400">
 {order.paymentMethod || 'Cash on Delivery'}
 </span>
 <div className="text-right">
 <span className="text-xs text-gray-400">Total</span>
 <p className="font-bold text-pink-700 text-lg">
 ₹{order.totalAmount.toLocaleString('en-IN')}
 </p>
 </div>
 </div>
 </div>
 );
 })}
 </div>
 )}
 </div>
 </div>
 );
}
