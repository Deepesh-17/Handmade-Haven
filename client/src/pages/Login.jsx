import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
 const { login } = useAuth();
 const navigate = useNavigate();
 const [form, setForm] = useState({ email: '', password: '' });
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 setLoading(true);
 try {
 await login(form.email, form.password);
 navigate('/');
 } catch (err) {
 setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
 } finally {
 setLoading(false);
 }
 };

 return (
 <div className="page-bg min-h-screen flex items-center justify-center px-4">
 <div className="w-full max-w-md">
 {/* Logo */}
 <div className="text-center mb-8">
 <span className="text-5xl mb-3 block animate-float"></span>
 <h1 className="text-3xl font-display font-bold text-gray-800">Welcome back!</h1>
 <p className="text-gray-500 mt-2">Sign in to your Handmade Haven account</p>
 </div>

 <div className="glass-card">
 <form onSubmit={handleSubmit} className="space-y-5">
 <div>
 <label className="input-label" htmlFor="login-email">Email</label>
 <input
 id="login-email"
 type="email"
 name="email"
 value={form.email}
 onChange={handleChange}
 required
 placeholder="jane@example.com"
 className="input-field"
 />
 </div>
 <div>
 <label className="input-label" htmlFor="login-password">Password</label>
 <input
 id="login-password"
 type="password"
 name="password"
 value={form.password}
 onChange={handleChange}
 required
 placeholder="••••••••"
 className="input-field"
 />
 </div>

 {error && (
 <p className="text-red-500 text-sm bg-red-50 rounded-2xl px-4 py-3">{error}</p>
 )}

 <button
 id="login-submit-btn"
 type="submit"
 disabled={loading}
 className="btn-primary w-full py-3 text-base disabled:opacity-60"
 >
 {loading ? ' Signing in...' : 'Sign In '}
 </button>
 </form>

 <p className="text-center text-sm text-gray-500 mt-5">
 Don't have an account?{' '}
 <Link to="/register" className="text-pink-600 font-semibold hover:text-pink-800 transition-colors">
 Join us!
 </Link>
 </p>
 </div>

 <p className="text-center text-xs text-gray-400 mt-6">
 By signing in, you agree to our Terms of Service and Privacy Policy.
 </p>
 </div>
 </div>
 );
}
