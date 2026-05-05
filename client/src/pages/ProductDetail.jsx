import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';

const BASE = import.meta.env.VITE_API_URL;

const CATEGORY_EMOJI = {
 bags: '', scrunchies: '', plushies: '', keychains: '', 'flower-pots': '',
};

export default function ProductDetail() {
 const { id } = useParams();
 const [product, setProduct] = useState(null);
 const [loading, setLoading] = useState(true);
 const [qty, setQty] = useState(1);
 const [added, setAdded] = useState(false);
 const { addToCart } = useCart();

 useEffect(() => {
 productService.getById(id)
 .then(({ data }) => { setProduct(data); setLoading(false); })
 .catch(() => setLoading(false));
 }, [id]);

 const handleAdd = () => {
 addToCart(product, qty);
 setAdded(true);
 setTimeout(() => setAdded(false), 2000);
 };

 if (loading) {
 return (
 <div className="page-bg">
 <div className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
 <div className="skeleton h-96 rounded-3xl" />
 <div className="space-y-4">
 <div className="skeleton h-10 rounded-2xl w-3/4" />
 <div className="skeleton h-6 rounded-2xl w-1/4" />
 <div className="skeleton h-24 rounded-2xl" />
 <div className="skeleton h-12 rounded-full w-1/2" />
 </div>
 </div>
 </div>
 );
 }

 if (!product) {
 return (
 <div className="page-bg flex items-center justify-center min-h-screen">
 <div className="text-center">
 <p className="text-6xl mb-4"></p>
 <h2 className="text-2xl font-display font-bold text-gray-700 mb-3">Product not found</h2>
 <Link to="/products" className="btn-primary">Back to Shop</Link>
 </div>
 </div>
 );
 }

 const imgSrc = product.image.startsWith('http')
 ? product.image
 : `${BASE}${product.image}`;

 return (
 <div className="page-bg">
 <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 {/* Breadcrumb */}
 <nav className="text-sm text-gray-400 mb-8 flex items-center gap-2">
 <Link to="/" className="hover:text-pink-600 transition-colors">Home</Link>
 <span>/</span>
 <Link to="/products" className="hover:text-pink-600 transition-colors">Shop</Link>
 <span>/</span>
 <span className="text-gray-600">{product.name}</span>
 </nav>

 <div className="grid md:grid-cols-2 gap-10 items-start">
 {/* Image */}
 <div className="sticky top-24">
 <div className="rounded-3xl overflow-hidden shadow-card-hover bg-pink-50 aspect-square">
 <img
 src={imgSrc}
 alt={product.name}
 className="w-full h-full object-cover"
 onError={(e) => {
 e.target.src = `https://placehold.co/600x600/fbcfe8/9d174d?text=${encodeURIComponent(product.name)}`;
 }}
 />
 </div>
 </div>

 {/* Info */}
 <div>
 <div className="flex items-center gap-2 mb-3">
 <span className="bg-pink-100 text-pink-700 text-xs font-semibold px-3 py-1 rounded-full">
 {CATEGORY_EMOJI[product.category]} {product.category}
 </span>
 <span className="bg-mint text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
 Made to Order
 </span>
 </div>

 <h1 className="text-3xl font-display font-bold text-gray-800 mb-3">
 {product.name}
 </h1>

 <p className="text-4xl font-bold text-pink-600 mb-4">
 ₹{product.price.toLocaleString('en-IN')}
 </p>

 <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

 {/* Made-to-order info */}
 <div className="flex items-center gap-3 bg-lavender/50 rounded-2xl px-5 py-4 mb-6">
 <span className="text-2xl"></span>
 <div>
 <p className="font-semibold text-gray-700 text-sm">Made-to-Order</p>
 <p className="text-gray-500 text-xs">
 Crafted especially for you in {product.madeToOrderDays}–{product.madeToOrderDays + 2} days
 </p>
 </div>
 </div>

 {/* Quantity */}
 <div className="flex items-center gap-4 mb-6">
 <span className="text-sm font-semibold text-gray-600">Quantity:</span>
 <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1 shadow-card">
 <button
 id="detail-qty-minus"
 onClick={() => setQty(Math.max(1, qty - 1))}
 className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200
 flex items-center justify-center font-bold text-pink-800 transition-colors"
 >
 −
 </button>
 <span className="w-8 text-center font-bold text-gray-800">{qty}</span>
 <button
 id="detail-qty-plus"
 onClick={() => setQty(qty + 1)}
 className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200
 flex items-center justify-center font-bold text-pink-800 transition-colors"
 >
 +
 </button>
 </div>
 </div>

 {/* Add to cart */}
 <div className="flex gap-3">
 <button
 id="detail-add-to-cart"
 onClick={handleAdd}
 className={`flex-1 py-3 rounded-full font-semibold text-base transition-all duration-300 ${
 added
 ? 'bg-green-100 text-green-700 shadow-none'
 : 'btn-primary shadow-pastel-lg'
 }`}
 >
 {added ? ' Added to Cart!' : ' Add to Cart'}
 </button>
 <Link to="/cart" className="btn-secondary py-3 px-6">
 View Cart
 </Link>
 </div>

 {/* Assurance */}
 <div className="grid grid-cols-3 gap-3 mt-8">
 {[
 { icon: '', label: '100% Handmade' },
 { icon: '', label: 'Made with Love' },
 { icon: '', label: 'Gift-Ready' },
 ].map(({ icon, label }) => (
 <div key={label} className="text-center p-3 bg-white rounded-2xl shadow-sm">
 <div className="text-2xl mb-1">{icon}</div>
 <p className="text-xs font-medium text-gray-600">{label}</p>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 </div>
 );
}
