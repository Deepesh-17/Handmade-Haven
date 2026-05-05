import { useState, useEffect } from 'react';
import { customOrderService } from '../../services/customOrderService';

const BASE = import.meta.env.VITE_API_URL;

const STATUSES = ['submitted', 'reviewed', 'accepted', 'rejected', 'completed'];

export default function CustomOrdersAdmin() {
 const [orders, setOrders] = useState([]);
 const [loading, setLoading] = useState(true);
 const [updating, setUpdating] = useState(null);

 const fetchOrders = () => {
 setLoading(true);
 customOrderService.getAllCustomOrders()
 .then(({ data }) => { setOrders(data); setLoading(false); })
 .catch(() => setLoading(false));
 };

 useEffect(() => {
 fetchOrders();
 }, []);

 const handleStatusUpdate = async (id, newStatus, currentNote) => {
 setUpdating(id);
 try {
 await customOrderService.updateStatus(id, newStatus, currentNote);
 fetchOrders();
 } catch (err) {
 alert('Failed to update status');
 } finally {
 setUpdating(null);
 }
 };

 return (
 <div className="page-bg min-h-screen pb-10">
 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <h1 className="text-3xl font-display font-bold text-gray-800 mb-8">Review Custom Orders </h1>

 {loading ? (
 <div className="space-y-4">
 {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-48 rounded-3xl" />)}
 </div>
 ) : orders.length === 0 ? (
 <p className="text-gray-500 text-center py-10">No custom orders found.</p>
 ) : (
 <div className="space-y-6">
 {orders.map(order => (
 <div key={order._id} className="bg-white rounded-3xl shadow-card p-6 border border-pink-50 flex flex-col md:flex-row gap-6">
 
 {/* Image Reference */}
 <div className="w-full md:w-48 flex-shrink-0">
 {order.referenceImage ? (
 <a href={order.referenceImage.startsWith('http') ? order.referenceImage : `${BASE}${order.referenceImage}`} target="_blank" rel="noreferrer">
 <img 
 src={order.referenceImage.startsWith('http') ? order.referenceImage : `${BASE}${order.referenceImage}`} 
 alt="Reference" 
 className="w-full h-48 md:h-full object-cover rounded-2xl bg-pink-50 border border-pink-100 hover:opacity-90 transition-opacity"
 />
 </a>
 ) : (
 <div className="w-full h-48 md:h-full bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center flex-col text-gray-400">
 <span className="text-3xl mb-2">️</span>
 <span className="text-xs">No image provided</span>
 </div>
 )}
 </div>

 {/* Details */}
 <div className="flex-1">
 <div className="flex justify-between items-start mb-4">
 <div>
 <p className="text-xs text-gray-400">Request from {order.user?.name} ({order.user?.email})</p>
 <p className="text-xs text-gray-400">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
 </div>
 <div className="text-right">
 <span className={`badge badge-${order.status}`}>{order.status}</span>
 <p className="font-bold text-pink-700 mt-1">Budget: ₹{order.budget}</p>
 </div>
 </div>

 <p className="text-gray-700 mb-4 whitespace-pre-wrap text-sm">{order.description}</p>

 <div className="bg-gray-50 rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center">
 <div className="flex-1 w-full">
 <label className="text-xs font-semibold text-gray-500 block mb-1">Update Status</label>
 <select 
 value={order.status}
 onChange={(e) => handleStatusUpdate(order._id, e.target.value, order.adminNote)}
 disabled={updating === order._id}
 className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-purple-300 focus:ring-2 focus:ring-purple-100 outline-none"
 >
 {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
 </select>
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
