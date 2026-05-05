import { Link } from 'react-router-dom';

export default function Footer() {
 const year = new Date().getFullYear();

 return (
 <footer className="bg-white border-t border-pink-100 mt-16">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
 {/* Brand */}
 <div>
 <div className="flex items-center gap-2 mb-4">
 <span className="text-3xl"></span>
 <div>
 <p className="font-display text-xl font-bold text-pink-700">Handmade Haven</p>
 <p className="text-xs text-pink-400 tracking-widest uppercase">Made with love</p>
 </div>
 </div>
 <p className="text-gray-500 text-sm leading-relaxed">
 Every stitch tells a story. We craft unique, made-to-order crochet pieces
 with care, patience, and lots of yarn. 🩷
 </p>
 </div>

 {/* Quick Links */}
 <div>
 <h4 className="font-semibold text-gray-800 mb-4">Quick Links</h4>
 <ul className="space-y-2">
 {[
 { label: '️ Shop All', to: '/products' },
 { label: ' Custom Order', to: '/custom-order' },
 { label: ' My Orders', to: '/orders' },
 { label: ' Cart', to: '/cart' },
 ].map(({ label, to }) => (
 <li key={to}>
 <Link to={to}
 className="text-gray-500 hover:text-pink-600 text-sm transition-colors">
 {label}
 </Link>
 </li>
 ))}
 </ul>
 </div>

 {/* Categories */}
 <div>
 <h4 className="font-semibold text-gray-800 mb-4">Categories</h4>
 <ul className="space-y-2">
 {[
 { label: ' Bags', cat: 'bags' },
 { label: ' Scrunchies', cat: 'scrunchies' },
 { label: ' Plushies', cat: 'plushies' },
 { label: ' Keychains', cat: 'keychains' },
 { label: ' Flower Pots', cat: 'flower-pots' },
 ].map(({ label, cat }) => (
 <li key={cat}>
 <Link to={`/products?category=${cat}`}
 className="text-gray-500 hover:text-pink-600 text-sm transition-colors">
 {label}
 </Link>
 </li>
 ))}
 </ul>
 </div>
 </div>

 <div className="border-t border-pink-50 mt-10 pt-6 flex flex-col sm:flex-row
 items-center justify-between gap-3">
 <p className="text-sm text-gray-400">
 © {year} Handmade Haven. All rights reserved.
 </p>
 <p className="text-sm text-pink-400 font-medium">
 Made with 🩷 and lots of yarn
 </p>
 </div>
 </div>
 </footer>
 );
}
