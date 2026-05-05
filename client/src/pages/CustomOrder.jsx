import CustomOrderForm from '../components/CustomOrderForm';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function CustomOrder() {
 const { user } = useAuth();

 if (!user) {
 return (
 <div className="page-bg min-h-screen flex items-center justify-center">
 <div className="text-center glass-card max-w-sm mx-auto">
 <p className="text-5xl mb-4"></p>
 <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">Sign in required</h2>
 <p className="text-gray-500 mb-6">Please sign in to submit a custom crochet request.</p>
 <Link to="/login" className="btn-primary">Sign In</Link>
 </div>
 </div>
 );
 }

 return (
 <div className="page-bg">
 {/* Hero */}
 <div className="hero-gradient py-14">
 <div className="max-w-2xl mx-auto px-4 text-center">
 <div className="text-6xl mb-4 animate-float"></div>
 <h1 className="text-4xl font-display font-bold text-gray-800 mb-3">
 Custom Crochet Order
 </h1>
 <p className="text-gray-600 text-lg">
 Can't find exactly what you're looking for? Let us create something just for you. 
 </p>
 </div>
 </div>

 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
 <div className="grid lg:grid-cols-5 gap-10">
 {/* How it works */}
 <div className="lg:col-span-2">
 <h2 className="font-display font-bold text-gray-800 text-xl mb-5">
 How it works 
 </h2>
 <div className="space-y-5">
 {[
 { step: '1', title: 'Describe Your Idea', text: 'Tell us what you want — colours, size, style, anything that helps us understand your vision.' },
 { step: '2', title: 'Share a Reference', text: 'Optionally upload an image — a Pinterest pin, a sketch, or anything that inspires you.' },
 { step: '3', title: 'Set Your Budget', text: 'We\'ll work with your budget and confirm before starting.' },
 { step: '4', title: 'We Craft It', text: 'Once confirmed, we\'ll get to crocheting your one-of-a-kind piece!' },
 ].map(({ step, title, text }) => (
 <div key={step} className="flex gap-4">
 <div className="w-9 h-9 rounded-full bg-pink-200 text-pink-800 font-bold text-sm
 flex items-center justify-center flex-shrink-0 mt-0.5">
 {step}
 </div>
 <div>
 <p className="font-semibold text-gray-700 text-sm mb-1">{title}</p>
 <p className="text-gray-400 text-xs leading-relaxed">{text}</p>
 </div>
 </div>
 ))}
 </div>

 <div className="mt-8 bg-lavender/50 rounded-2xl p-5">
 <p className="text-sm font-semibold text-gray-700 mb-1"> Response time</p>
 <p className="text-xs text-gray-500">
 We typically review custom requests within 24–48 hours and will contact you via
 the email on your account.
 </p>
 </div>
 </div>

 {/* Form */}
 <div className="lg:col-span-3">
 <CustomOrderForm />
 </div>
 </div>
 </div>
 </div>
 );
}
