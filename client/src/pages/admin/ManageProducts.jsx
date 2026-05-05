import { useState, useEffect } from 'react';
import { productService } from '../../services/productService';

const BASE = import.meta.env.VITE_API_URL;

export default function ManageProducts() {
 const [products, setProducts] = useState([]);
 const [loading, setLoading] = useState(true);
 const [isModalOpen, setIsModalOpen] = useState(false);
 const [editingId, setEditingId] = useState(null);
 
 const [form, setForm] = useState({
 name: '', price: '', description: '', category: '', madeToOrderDays: 3
 });
 const [imageFile, setImageFile] = useState(null);
 const [error, setError] = useState('');

 const fetchProducts = () => {
 setLoading(true);
 productService.getAll()
 .then(({ data }) => { setProducts(data); setLoading(false); })
 .catch(() => setLoading(false));
 };

 useEffect(() => {
 fetchProducts();
 }, []);

 const openAdd = () => {
 setForm({ name: '', price: '', description: '', category: '', madeToOrderDays: 3 });
 setImageFile(null);
 setEditingId(null);
 setError('');
 setIsModalOpen(true);
 };

 const openEdit = (product) => {
 setForm({
 name: product.name,
 price: product.price,
 description: product.description,
 category: product.category,
 madeToOrderDays: product.madeToOrderDays
 });
 setImageFile(null);
 setEditingId(product._id);
 setError('');
 setIsModalOpen(true);
 };

 const handleDelete = async (id) => {
 if (!window.confirm('Are you sure you want to delete this product?')) return;
 try {
 await productService.delete(id);
 fetchProducts();
 } catch (err) {
 alert('Failed to delete product');
 }
 };

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 
 const formData = new FormData();
 Object.keys(form).forEach(key => formData.append(key, form[key]));
 if (imageFile) formData.append('image', imageFile);

 try {
 if (editingId) {
 await productService.update(editingId, formData);
 } else {
 if (!imageFile) {
 setError('Image is required for new products');
 return;
 }
 await productService.create(formData);
 }
 setIsModalOpen(false);
 fetchProducts();
 } catch (err) {
 setError(err.response?.data?.message || 'Failed to save product');
 }
 };

 return (
 <div className="page-bg min-h-screen pb-10">
 <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <div className="flex items-center justify-between mb-8">
 <h1 className="text-3xl font-display font-bold text-gray-800">Manage Products</h1>
 <button id="manage-add-product-btn" onClick={openAdd} className="btn-admin">
 + Add New
 </button>
 </div>

 <div className="bg-white rounded-3xl shadow-card overflow-hidden">
 <div className="overflow-x-auto">
 <table className="w-full text-left border-collapse">
 <thead>
 <tr className="bg-pink-50 text-gray-600 text-sm border-b border-pink-100">
 <th className="py-4 px-6 font-semibold">Product</th>
 <th className="py-4 px-6 font-semibold">Category</th>
 <th className="py-4 px-6 font-semibold">Price</th>
 <th className="py-4 px-6 font-semibold text-right">Actions</th>
 </tr>
 </thead>
 <tbody>
 {loading ? (
 <tr>
 <td colSpan="4" className="py-10 text-center text-gray-500">Loading...</td>
 </tr>
 ) : products.length === 0 ? (
 <tr>
 <td colSpan="4" className="py-10 text-center text-gray-500">No products found.</td>
 </tr>
 ) : (
 products.map(p => (
 <tr key={p._id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
 <td className="py-4 px-6">
 <div className="flex items-center gap-3">
 <img 
 src={p.image.startsWith('http') ? p.image : `${BASE}${p.image}`} 
 alt={p.name} 
 className="w-12 h-12 rounded-xl object-cover bg-pink-50"
 />
 <span className="font-semibold text-gray-800">{p.name}</span>
 </div>
 </td>
 <td className="py-4 px-6 text-gray-600 capitalize">{p.category.replace('-', ' ')}</td>
 <td className="py-4 px-6 font-semibold text-pink-700">₹{p.price}</td>
 <td className="py-4 px-6 text-right">
 <button onClick={() => openEdit(p)} className="text-blue-500 hover:text-blue-700 mr-4 font-semibold text-sm">Edit</button>
 <button onClick={() => handleDelete(p._id)} className="text-red-500 hover:text-red-700 font-semibold text-sm">Delete</button>
 </td>
 </tr>
 ))
 )}
 </tbody>
 </table>
 </div>
 </div>
 </div>

 {/* Modal */}
 {isModalOpen && (
 <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
 <div className="bg-white rounded-3xl w-full max-w-xl my-8">
 <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white rounded-t-3xl z-10">
 <h2 className="text-xl font-display font-bold text-gray-800">
 {editingId ? 'Edit Product' : 'Add Product'}
 </h2>
 <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"></button>
 </div>
 
 <form onSubmit={handleSubmit} className="p-6 space-y-4">
 {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-xl">{error}</p>}
 
 <div>
 <label className="input-label">Name</label>
 <input type="text" name="name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="input-field" required />
 </div>
 
 <div className="grid grid-cols-2 gap-4">
 <div>
 <label className="input-label">Price (₹)</label>
 <input type="number" name="price" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="input-field" required />
 </div>
 <div>
 <label className="input-label">Days to Make</label>
 <input type="number" name="madeToOrderDays" value={form.madeToOrderDays} onChange={e => setForm({...form, madeToOrderDays: e.target.value})} className="input-field" required />
 </div>
 </div>

 <div>
 <label className="input-label">Category</label>
 <input type="text" name="category" value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="input-field" required placeholder="e.g. bags, scrunchies..." />
 </div>

 <div>
 <label className="input-label">Description</label>
 <textarea name="description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input-field resize-none" rows={3} required />
 </div>

 <div>
 <label className="input-label">Image</label>
 <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="input-field p-2" />
 {!imageFile && editingId && <p className="text-xs text-gray-500 mt-1">Leave empty to keep current image</p>}
 </div>

 <div className="pt-4 flex justify-end gap-3 sticky bottom-0 bg-white z-10 pb-2 border-t border-gray-50 mt-4">
 <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancel</button>
 <button id="modal-submit-btn" type="submit" className="btn-primary">{editingId ? 'Update' : 'Save'}</button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 );
}
