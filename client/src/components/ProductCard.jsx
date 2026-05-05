import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const BASE = import.meta.env.VITE_API_URL;

const CATEGORY_EMOJI = {
 bags: '',
 scrunchies: '',
 plushies: '',
 keychains: '',
 'flower-pots': '',
};

export default function ProductCard({ product }) {
 const { addToCart } = useCart();

 const imgSrc = product.image.startsWith('http')
 ? product.image
 : `${BASE}${product.image}`;

 const handleAdd = (e) => {
 e.preventDefault();
 e.stopPropagation();
 addToCart(product);
 };

 return (
 <Link to={`/products/${product._id}`} className="block group">
 <div className="product-card h-full flex flex-col">
 {/* Image */}
 <div className="relative overflow-hidden bg-pink-50 aspect-square">
 <img
 src={imgSrc}
 alt={product.name}
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 onError={(e) => {
 e.target.src = `https://placehold.co/400x400/fbcfe8/9d174d?text=${encodeURIComponent(product.name)}`;
 }}
 />
 {/* Made-to-order badge */}
 <div className="absolute top-3 left-3">
 <span className="bg-white/90 backdrop-blur-sm text-pink-700 text-xs
 font-semibold px-2 py-1 rounded-full shadow-sm">
 {product.madeToOrderDays}–{product.madeToOrderDays + 2} days
 </span>
 </div>
 {/* Category badge */}
 <div className="absolute top-3 right-3">
 <span className="bg-white/90 backdrop-blur-sm text-gray-600 text-xs
 px-2 py-1 rounded-full shadow-sm">
 {CATEGORY_EMOJI[product.category] || ''} {product.category}
 </span>
 </div>
 {/* Quick add overlay */}
 <div className="absolute inset-0 bg-pink-900/0 group-hover:bg-pink-900/10
 transition-colors duration-300 flex items-end justify-center pb-4">
 <button
 id={`add-to-cart-${product._id}`}
 onClick={handleAdd}
 className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0
 transition-all duration-300 btn-primary shadow-pastel-lg text-xs py-2 px-5"
 >
 + Add to Cart
 </button>
 </div>
 </div>

 {/* Info */}
 <div className="p-4 flex flex-col flex-1">
 <h3 className="font-display font-semibold text-gray-800 mb-1 line-clamp-2 group-hover:text-pink-700 transition-colors">
 {product.name}
 </h3>
 <p className="text-gray-500 text-xs line-clamp-2 mb-3 flex-1">
 {product.description}
 </p>
 <div className="flex items-center justify-between">
 <span className="text-xl font-bold text-pink-700">
 ₹{product.price.toLocaleString('en-IN')}
 </span>
 <button
 id={`product-card-add-${product._id}`}
 onClick={handleAdd}
 className="w-9 h-9 rounded-full bg-pink-100 hover:bg-pink-200
 flex items-center justify-center transition-colors text-pink-700 font-bold text-lg"
 title="Add to cart"
 >
 +
 </button>
 </div>
 </div>
 </div>
 </Link>
 );
}
