import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/productService';

const CATEGORIES = [
 { key: '', label: 'All', emoji: '' },
 { key: 'bags', label: 'Bags', emoji: '' },
 { key: 'scrunchies', label: 'Scrunchies', emoji: '' },
 { key: 'plushies', label: 'Plushies', emoji: '' },
 { key: 'keychains', label: 'Keychains', emoji: '' },
 { key: 'flower-pots', label: 'Flower Pots', emoji: '' },
];

export default function Products() {
 const [searchParams, setSearchParams] = useSearchParams();
 const [products, setProducts] = useState([]);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState('');

 const activeCategory = searchParams.get('category') || '';

 useEffect(() => {
 setLoading(true);
 setError('');
 productService.getAll(activeCategory)
 .then(({ data }) => {
 setProducts(data);
 setLoading(false);
 })
 .catch(() => {
 setError('Failed to load products. Please try again.');
 setLoading(false);
 });
 }, [activeCategory]);

 const handleCategory = (cat) => {
 if (cat) {
 setSearchParams({ category: cat });
 } else {
 setSearchParams({});
 }
 };

 return (
 <div className="page-bg">
 {/* Header */}
 <div className="hero-gradient py-12">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
 <h1 className="text-4xl font-display font-bold text-gray-800 mb-3">Our Collection</h1>
 <p className="text-gray-500 max-w-lg mx-auto">
 Every piece is made to order with love. Browse our handmade crochet creations. 
 </p>
 </div>
 </div>

 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 {/* Category Filter */}
 <div className="flex flex-wrap gap-3 mb-8">
 {CATEGORIES.map(({ key, label, emoji }) => (
 <button
 key={key || 'all'}
 id={`filter-${key || 'all'}`}
 onClick={() => handleCategory(key)}
 className={activeCategory === key ? 'category-pill-active' : 'category-pill-inactive'}
 >
 {emoji} {label}
 </button>
 ))}
 </div>

 {/* Results count */}
 {!loading && !error && (
 <p className="text-gray-400 text-sm mb-6">
 {products.length} {products.length === 1 ? 'item' : 'items'} found
 {activeCategory && ` in "${activeCategory}"`}
 </p>
 )}

 {/* Grid */}
 {loading ? (
 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
 {[...Array(8)].map((_, i) => (
 <div key={i} className="skeleton h-80 rounded-3xl" />
 ))}
 </div>
 ) : error ? (
 <div className="text-center py-20">
 <p className="text-4xl mb-4"></p>
 <p className="text-gray-500">{error}</p>
 </div>
 ) : products.length === 0 ? (
 <div className="text-center py-20">
 <p className="text-6xl mb-4"></p>
 <h3 className="text-xl font-display font-semibold text-gray-700 mb-2">
 No products found
 </h3>
 <p className="text-gray-400">
 No items in this category yet. Check back soon!
 </p>
 </div>
 ) : (
 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
 {products.map((p) => <ProductCard key={p._id} product={p} />)}
 </div>
 )}
 </div>
 </div>
 );
}
