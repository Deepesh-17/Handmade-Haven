import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { productService } from '../services/productService';

const CATEGORIES = [
 { key: 'bags', label: 'Bags' },
 { key: 'scrunchies', label: 'Scrunchies' },
 { key: 'plushies', label: 'Plushies' },
 { key: 'keychains', label: 'Keychains' },
 { key: 'flower-pots', label: 'Flower Pots' },
];

export default function Home() {
 const [featured, setFeatured] = useState([]);
 const [loadingFeatured, setLoadingFeatured] = useState(true);

 useEffect(() => {
 productService.getAll().then(({ data }) => {
 // Show first 4 products as featured
 setFeatured(data.slice(0, 4));
 setLoadingFeatured(false);
 }).catch(() => setLoadingFeatured(false));
 }, []);

 return (
 <div className="page-bg">
 {/* ── Hero ─────────────────────────────────────────────────── */}
 <section className="hero-gradient relative overflow-hidden">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
 <div className="grid lg:grid-cols-2 gap-12 items-center">
 <div>
 <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm
 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full
 shadow-sm mb-6 border border-pink-100">
 <span className="animate-pulse"></span> Handcrafted with love
 </div>
 <h1 className="text-5xl lg:text-6xl font-display font-bold text-gray-800 mb-6 leading-tight">
 Where Every<br />
 <span className="text-pink-500">Stitch</span> Tells<br />
 a Story
 </h1>
 <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-md">
 Discover unique, handmade crochet creations — bags, plushies, scrunchies, and more.
 All made-to-order with care, one stitch at a time.
 </p>
 <div className="flex flex-wrap gap-4">
 <Link to="/products" id="hero-shop-btn" className="btn-primary text-base px-8 py-3">
 Shop Now 
 </Link>
 <Link to="/custom-order" id="hero-custom-btn" className="btn-secondary text-base px-8 py-3">
 Custom Order 
 </Link>
 </div>
 <div className="flex items-center gap-6 mt-10">
 {[
 { value: '100%', label: 'Handmade' },
 { value: '3–5', label: 'Days delivery' },
 { value: '10+', label: 'Color options' },
 ].map(({ value, label }) => (
 <div key={label} className="text-center">
 <p className="text-2xl font-bold text-pink-600">{value}</p>
 <p className="text-xs text-gray-500 mt-0.5">{label}</p>
 </div>
 ))}
 </div>
 </div>

 </div>
 </div>
 </section>

 {/* ── Categories ───────────────────────────────────────────── */}
 <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
 <div className="text-center mb-10">
 <h2 className="section-title">Shop by Category</h2>
 <p className="section-subtitle">Find your perfect handmade piece</p>
 </div>
 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
 {CATEGORIES.map(({ key, label, emoji }) => (
 <Link
 key={key}
 to={`/products?category=${key}`}
 id={`category-${key}`}
 className="group flex flex-col items-center gap-3 p-6 bg-white rounded-3xl
 shadow-card hover:shadow-card-hover hover:-translate-y-1
 transition-all duration-300 cursor-pointer"
 >
 <span className="text-sm font-semibold text-gray-700 group-hover:text-pink-600 transition-colors mt-2">
 {label}
 </span>
 </Link>
 ))}
 </div>
 </section>

 {/* ── Featured Products ─────────────────────────────────────── */}
 <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
 <div className="flex items-center justify-between mb-8">
 <div>
 <h2 className="section-title mb-0">Featured Picks </h2>
 <p className="text-gray-500 text-sm mt-1">Our most loved creations</p>
 </div>
 <Link to="/products" className="btn-secondary text-sm">View All →</Link>
 </div>
 {loadingFeatured ? (
 <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
 {[...Array(4)].map((_, i) => (
 <div key={i} className="skeleton h-80 rounded-3xl" />
 ))}
 </div>
 ) : (
 <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
 {featured.map((p) => <ProductCard key={p._id} product={p} />)}
 </div>
 )}
 </section>

 {/* ── Custom Order CTA ──────────────────────────────────────── */}
 <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
 <div className="bg-gradient-to-r from-pink-100 via-lavender to-mint
 rounded-3xl p-10 text-center relative overflow-hidden">
 <h2 className="text-3xl font-display font-bold text-gray-800 mb-3 relative z-10">
 Have Something Special in Mind? 
 </h2>
 <p className="text-gray-600 max-w-xl mx-auto mb-6 relative z-10">
 Submit a custom crochet request! Describe your dream item, share a reference image,
 and set your budget. We'll craft it just for you.
 </p>
 <Link to="/custom-order" id="cta-custom-btn" className="btn-primary text-base px-10 py-3 relative z-10">
 Start a Custom Order 
 </Link>
 </div>
 </section>
 </div>
 );
}
