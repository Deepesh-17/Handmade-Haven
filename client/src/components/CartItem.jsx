import { useCart } from '../context/CartContext';

const BASE = import.meta.env.VITE_API_URL;

export default function CartItem({ item }) {
 const { updateQty, removeFromCart } = useCart();

 const imgSrc = item.image?.startsWith('http')
 ? item.image
 : `${BASE}${item.image}`;

 return (
 <div className="flex items-center gap-4 py-4 border-b border-pink-50 last:border-0">
 {/* Thumbnail */}
 <div className="w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden bg-pink-50">
 <img
 src={imgSrc}
 alt={item.name}
 className="w-full h-full object-cover"
 onError={(e) => {
 e.target.src = `https://placehold.co/80x80/fbcfe8/9d174d?text=`;
 }}
 />
 </div>

 {/* Info */}
 <div className="flex-1 min-w-0">
 <h4 className="font-semibold text-gray-800 text-sm truncate">{item.name}</h4>
 <p className="text-pink-700 font-bold">₹{item.price.toLocaleString('en-IN')}</p>
 <p className="text-gray-400 text-xs mt-0.5">
 Subtotal: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
 </p>
 </div>

 {/* Quantity Controls */}
 <div className="flex items-center gap-2 flex-shrink-0">
 <button
 id={`cart-decrease-${item._id}`}
 onClick={() => updateQty(item._id, item.quantity - 1)}
 className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200
 flex items-center justify-center text-pink-800 font-bold transition-colors"
 >
 −
 </button>
 <span className="w-6 text-center font-semibold text-gray-700 text-sm">
 {item.quantity}
 </span>
 <button
 id={`cart-increase-${item._id}`}
 onClick={() => updateQty(item._id, item.quantity + 1)}
 className="w-8 h-8 rounded-full bg-pink-100 hover:bg-pink-200
 flex items-center justify-center text-pink-800 font-bold transition-colors"
 >
 +
 </button>
 </div>

 {/* Remove */}
 <button
 id={`cart-remove-${item._id}`}
 onClick={() => removeFromCart(item._id)}
 className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
 title="Remove item"
 >
 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
 d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
 </svg>
 </button>
 </div>
 );
}
