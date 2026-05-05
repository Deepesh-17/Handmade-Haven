import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
 const { register } = useAuth();
 const navigate = useNavigate();
 const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 if (form.password !== form.confirm) {
 setError('Passwords do not match');
 return;
 }
 if (form.password.length < 6) {
 setError('Password must be at least 6 characters');
 return;
 }
 setLoading(true);
 try {
 await register(form.name, form.email, form.password);
 navigate('/');
 } catch (err) {
 setError(err.response?.data?.message || 'Registration failed. Please try again.');
 } finally {
 setLoading(false);
 }
 };

 return (
 <div className="page-bg min-h-screen flex items-center justify-center px-4 py-10">
 <div className="w-full max-w-md">
 {/* Logo */}
 <div className="text-center mb-8">
 <span className="text-5xl mb-3 block animate-float"></span>
 <h1 className="text-3xl font-display font-bold text-gray-800">Join Handmade Haven</h1>
 <p className="text-gray-500 mt-2">Create your account and start shopping handmade!</p>
 </div>

 <div className="glass-card">
 <form onSubmit={handleSubmit} className="space-y-5">
 <div>
 <label className="input-label" htmlFor="reg-name">Full Name</label>
 <input
 id="reg-name"
 type="text"
 name="name"
 value={form.name}
 onChange={handleChange}
 required
 placeholder="Jane Doe"
 className="input-field"
 />
 </div>
 <div>
 <label className="input-label" htmlFor="reg-email">Email</label>
 <input
 id="reg-email"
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
 <label className="input-label" htmlFor="reg-password">Password</label>
 <input
 id="reg-password"
 type="password"
 name="password"
 value={form.password}
 onChange={handleChange}
 required
 placeholder="At least 6 characters"
 className="input-field"
 />
 </div>
 <div>
 <label className="input-label" htmlFor="reg-confirm">Confirm Password</label>
 <input
 id="reg-confirm"
 type="password"
 name="confirm"
 value={form.confirm}
 onChange={handleChange}
 required
 placeholder="Repeat your password"
 className="input-field"
 />
 </div>

 {error && (
 <p className="text-red-500 text-sm bg-red-50 rounded-2xl px-4 py-3">{error}</p>
 )}

 <button
 id="register-submit-btn"
 type="submit"
 disabled={loading}
 className="btn-primary w-full py-3 text-base disabled:opacity-60"
 >
 {loading ? ' Creating account...' : 'Create Account '}
 </button>
 </form>

 <p className="text-center text-sm text-gray-500 mt-5">
 Already have an account?{' '}
 <Link to="/login" className="text-pink-600 font-semibold hover:text-pink-800 transition-colors">
 Sign in
 </Link>
 </p>
 </div>
 </div>
 </div>
 );
}
