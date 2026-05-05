import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { orderService } from '../../services/orderService';
import { customOrderService } from '../../services/customOrderService';

export default function AdminDashboard() {
 const [stats, setStats] = useState({ products: 0, orders: 0, customOrders: 0 });
 const [recentOrders, setRecentOrders] = useState([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 Promise.all([
 productService.getAll(),
 orderService.getAllOrders(),
 customOrderService.getAllCustomOrders(),
 ]).then(([prod, ord, custom]) => {
 setStats({
 products: prod.data.length,
 orders: ord.data.length,
 customOrders: custom.data.length,
 });
 setRecentOrders(ord.data.slice(0, 5));
 setLoading(false);
 }).catch(() => setLoading(false));
 }, []);

 const STAT_CARDS = [
 { label: 'Total Products', value: stats.products, icon: '', color: 'bg-pink-50', text: 'text-pink-700', link: '/admin/products' },
 { label: 'Total Orders', value: stats.orders, icon: '', color: 'bg-purple-50', text: 'text-purple-700', link: '/admin/orders' },
 { label: 'Custom Requests',value: stats.customOrders, icon: '', color: 'bg-mint', text: 'text-green-700', link: '/admin/custom-orders' },
 ];

 return (
 <div className="page-bg">
 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <div className="flex items-center justify-between mb-8">
 <div>
 <h1 className="text-3xl font-display font-bold text-gray-800">Admin Dashboard </h1>
 <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
 </div>
 <Link to="/admin/products" id="admin-add-product-btn" className="btn-admin">
 + Add Product
 </Link>
 </div>

 {/* Stats */}
 {loading ? (
 <div className="grid grid-cols-3 gap-5 mb-10">
 {[...Array(3)].map((_, i) => <div key={i} className="skeleton h-28 rounded-3xl" />)}
 </div>
 ) : (
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
 {STAT_CARDS.map(({ label, value, icon, color, text, link }) => (
 <div key={label} className={`${color} rounded-3xl p-6 flex items-center gap-4`}>
 <span className="text-4xl">{icon}</span>
 <div>
 <p className={`text-3xl font-bold ${text}`}>{value}</p>
 <p className="text-gray-600 text-sm">{label}</p>
 {link && (
 <Link to={link} className={`text-xs ${text} underline mt-1 hover:opacity-70`}>
 Manage →
 </Link>
 )}
 </div>
 </div>
 ))}
 </div>
 )}

 {/* Quick Links */}
 <div className="grid sm:grid-cols-3 gap-5 mb-10">
 <Link
 to="/admin/products"
 id="admin-manage-products-link"
 className="section-card flex items-center gap-4 hover:shadow-card-hover transition-shadow"
 >
 <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center text-3xl">
 
 </div>
 <div>
 <p className="font-display font-bold text-gray-800">Manage Products</p>
 <p className="text-gray-500 text-sm">Add, edit, or delete products</p>
 </div>
 <span className="ml-auto text-pink-400 text-xl">→</span>
 </Link>
 <Link
 to="/admin/orders"
 id="admin-manage-orders-link"
 className="section-card flex items-center gap-4 hover:shadow-card-hover transition-shadow"
 >
 <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl">
 
 </div>
 <div>
 <p className="font-display font-bold text-gray-800">Manage Orders</p>
 <p className="text-gray-500 text-sm">View shipping details & status</p>
 </div>
 <span className="ml-auto text-blue-400 text-xl">→</span>
 </Link>
 <Link
 to="/admin/custom-orders"
 id="admin-manage-custom-link"
 className="section-card flex items-center gap-4 hover:shadow-card-hover transition-shadow"
 >
 <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-3xl">
 
 </div>
 <div>
 <p className="font-display font-bold text-gray-800">Custom Orders</p>
 <p className="text-gray-500 text-sm">Review custom crochet requests</p>
 </div>
 <span className="ml-auto text-purple-400 text-xl">→</span>
 </Link>
 </div>

 {/* Recent Orders */}
 <div className="section-card">
 <div className="flex items-center justify-between mb-5">
 <h2 className="font-display font-bold text-gray-800 text-xl">Recent Orders</h2>
 <Link to="/admin/orders" className="text-sm font-semibold text-pink-600 hover:text-pink-800 transition-colors">
 View All →
 </Link>
 </div>
 {recentOrders.length === 0 ? (
 <p className="text-gray-400 text-sm">No orders yet.</p>
 ) : (
 <div className="space-y-3">
 {recentOrders.map((order) => (
 <div key={order._id}
 className="flex items-center justify-between py-3 border-b border-pink-50 last:border-0">
 <div>
 <p className="font-mono text-sm text-gray-600">#{order._id.slice(-8).toUpperCase()}</p>
 <p className="text-xs text-gray-400">{order.user?.name} · {new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
 </div>
 <div className="text-right">
 <p className="font-bold text-pink-700">₹{order.totalAmount.toLocaleString('en-IN')}</p>
 <span className={`badge-${order.status} badge text-xs`}>{order.status}</span>
 </div>
 </div>
 ))}
 </div>
 )}
 </div>
 </div>
 </div>
 );
}
