import { useEffect, useState } from 'react';
import { orderService } from '../../services/orderService';

const STATUS_CONFIG = {
 pending: { badge: 'badge-pending', label: 'Pending' },
 processing: { badge: 'badge-processing', label: 'Processing' },
 shipped: { badge: 'badge-shipped', label: 'Shipped' },
 delivered: { badge: 'badge-delivered', label: 'Delivered' },
};

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered'];

export default function AdminOrders() {
 const [orders, setOrders] = useState([]);
 const [loading, setLoading] = useState(true);
 const [updatingId, setUpdatingId] = useState(null);

 const fetchOrders = () => {
 setLoading(true);
 orderService.getAllOrders()
 .then(({ data }) => { setOrders(data); setLoading(false); })
 .catch(() => setLoading(false));
 };

 useEffect(() => {
 fetchOrders();
 }, []);

 const handleStatusChange = async (orderId, newStatus) => {
 setUpdatingId(orderId);
 try {
 await orderService.updateOrderStatus(orderId, newStatus);
 fetchOrders();
 } catch (err) {
 alert('Failed to update order status');
 } finally {
 setUpdatingId(null);
 }
 };

 return (
 <div className="page-bg min-h-screen pb-10">
 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <h1 className="text-3xl font-display font-bold text-gray-800 mb-8">Manage Orders </h1>

 {loading ? (
 <div className="space-y-5">
 {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-48 rounded-3xl" />)}
 </div>
 ) : orders.length === 0 ? (
 <div className="bg-white rounded-3xl shadow-card p-10 text-center">
 <p className="text-5xl mb-4"></p>
 <p className="text-xl font-display font-bold text-gray-700">No orders found.</p>
 </div>
 ) : (
 <div className="space-y-6">
 {orders.map(order => (
 <div key={order._id} className="bg-white rounded-3xl shadow-card overflow-hidden">
 {/* Header */}
 <div className="bg-pink-50/50 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-pink-50">
 <div>
 <p className="font-mono text-sm font-semibold text-gray-700">
 Order #{order._id.slice(-8).toUpperCase()}
 </p>
 <p className="text-xs text-gray-500 mt-1">
 {new Date(order.createdAt).toLocaleString('en-IN')}
 </p>
 </div>
 
 <div className="flex items-center gap-4">
 <div className="flex flex-col items-end">
 <span className="text-xs text-gray-400 mb-1">Status</span>
 <select 
 value={order.status}
 onChange={(e) => handleStatusChange(order._id, e.target.value)}
 disabled={updatingId === order._id}
 className={`text-xs px-3 py-1.5 rounded-full font-semibold outline-none border border-transparent focus:border-pink-300 transition-colors ${STATUS_CONFIG[order.status]?.badge || 'badge-pending'}`}
 >
 {STATUS_OPTIONS.map(s => (
 <option key={s} value={s} className="bg-white text-gray-800">
 {STATUS_CONFIG[s].label}
 </option>
 ))}
 </select>
 </div>
 </div>
 </div>

 <div className="p-6 grid lg:grid-cols-2 gap-8">
 {/* Left Col: Customer Info */}
 <div>
 <h3 className="text-sm font-bold text-gray-700 mb-4 border-b border-gray-100 pb-2">Customer & Shipping</h3>
 <div className="space-y-3 text-sm">
 <div className="flex items-start gap-3">
 <span className="text-lg"></span>
 <div>
 <p className="font-semibold text-gray-800">{order.shippingAddress.fullName}</p>
 <p className="text-gray-500 text-xs">Account: {order.user?.name} ({order.user?.email})</p>
 </div>
 </div>
 <div className="flex items-start gap-3">
 <span className="text-lg"></span>
 <p className="text-gray-600 mt-1">{order.shippingAddress.phone}</p>
 </div>
 <div className="flex items-start gap-3">
 <span className="text-lg"></span>
 <div className="text-gray-600 leading-relaxed mt-0.5">
 <p>{order.shippingAddress.addressLine1}</p>
 {order.shippingAddress.addressLine2 && <p>{order.shippingAddress.addressLine2}</p>}
 <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
 </div>
 </div>
 </div>
 </div>

 {/* Right Col: Items */}
 <div>
 <h3 className="text-sm font-bold text-gray-700 mb-4 border-b border-gray-100 pb-2">Order Items</h3>
 <div className="space-y-3">
 {order.items.map((item, idx) => (
 <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
 <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
 
 </div>
 <div className="flex-1">
 <p className="text-sm font-medium text-gray-800 truncate">{item.name}</p>
 <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
 </div>
 <p className="text-sm font-semibold text-pink-700">
 ₹{(item.price * item.quantity).toLocaleString('en-IN')}
 </p>
 </div>
 ))}
 </div>

 <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
 <div>
 <p className="text-xs text-gray-400">Payment Method</p>
 <p className="text-sm font-medium text-gray-700">{order.paymentMethod}</p>
 </div>
 <div className="text-right">
 <p className="text-xs text-gray-400">Total Amount</p>
 <p className="text-xl font-bold text-pink-600">₹{order.totalAmount.toLocaleString('en-IN')}</p>
 </div>
 </div>
 </div>
 </div>

 </div>
 ))}
 </div>
 )}
 </div>
 </div>
 );
}
