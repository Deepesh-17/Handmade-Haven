import { useState } from 'react';
import { customOrderService } from '../services/customOrderService';

export default function CustomOrderForm() {
 const [form, setForm] = useState({ description: '', budget: '' });
 const [imageFile, setImageFile] = useState(null);
 const [imagePreview, setImagePreview] = useState(null);
 const [loading, setLoading] = useState(false);
 const [success, setSuccess] = useState(false);
 const [error, setError] = useState('');

 const handleChange = (e) => {
 setForm({ ...form, [e.target.name]: e.target.value });
 };

 const handleImage = (e) => {
 const file = e.target.files[0];
 if (file) {
 setImageFile(file);
 setImagePreview(URL.createObjectURL(file));
 }
 };

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 setLoading(true);
 try {
 const data = new FormData();
 data.append('description', form.description);
 data.append('budget', form.budget);
 if (imageFile) data.append('referenceImage', imageFile);

 await customOrderService.submit(data);
 setSuccess(true);
 setForm({ description: '', budget: '' });
 setImageFile(null);
 setImagePreview(null);
 } catch (err) {
 setError(err.response?.data?.message || 'Failed to submit. Please try again.');
 } finally {
 setLoading(false);
 }
 };

 if (success) {
 return (
 <div className="glass-card text-center py-12">
 <div className="text-6xl mb-4 animate-bounce"></div>
 <h3 className="text-2xl font-display font-bold text-gray-800 mb-2">
 Request Submitted!
 </h3>
 <p className="text-gray-500 mb-6">
 We've received your custom crochet request. We'll review it and get back to you soon! 
 </p>
 <button
 id="custom-order-another-btn"
 onClick={() => setSuccess(false)}
 className="btn-primary"
 >
 Submit Another Request
 </button>
 </div>
 );
 }

 return (
 <form onSubmit={handleSubmit} className="glass-card space-y-6">
 <div>
 <label className="input-label" htmlFor="custom-description">
 Describe your dream crochet item 
 </label>
 <textarea
 id="custom-description"
 name="description"
 value={form.description}
 onChange={handleChange}
 required
 rows={5}
 placeholder="e.g. A small pink bunny plushie with a bow, approximately 15 cm tall, in pastel pink cotton yarn..."
 className="input-field resize-none"
 />
 </div>

 <div>
 <label className="input-label" htmlFor="custom-budget">
 Your Budget (₹)
 </label>
 <input
 id="custom-budget"
 type="number"
 name="budget"
 value={form.budget}
 onChange={handleChange}
 required
 min={1}
 placeholder="e.g. 350"
 className="input-field"
 />
 <p className="text-xs text-gray-400 mt-1">
 We'll try our best to work within your budget. We'll confirm before proceeding.
 </p>
 </div>

 <div>
 <label className="input-label" htmlFor="custom-image">
 Reference Image <span className="text-gray-400 font-normal">(optional)</span>
 </label>
 <div
 className="border-2 border-dashed border-pink-200 rounded-2xl p-6 text-center
 hover:border-pink-300 transition-colors cursor-pointer relative"
 onClick={() => document.getElementById('custom-image').click()}
 >
 {imagePreview ? (
 <img
 src={imagePreview}
 alt="Reference preview"
 className="max-h-48 mx-auto rounded-xl object-contain"
 />
 ) : (
 <>
 <div className="text-4xl mb-2">️</div>
 <p className="text-gray-500 text-sm">
 Click to upload a reference image
 </p>
 <p className="text-gray-400 text-xs mt-1">JPG, PNG, WEBP up to 20 MB</p>
 </>
 )}
 <input
 id="custom-image"
 type="file"
 accept="image/*"
 onChange={handleImage}
 className="hidden"
 />
 </div>
 {imagePreview && (
 <button
 type="button"
 onClick={() => { setImageFile(null); setImagePreview(null); }}
 className="text-xs text-red-400 hover:text-red-600 mt-2 transition-colors"
 >
 Remove image
 </button>
 )}
 </div>

 {error && (
 <p className="text-red-500 text-sm bg-red-50 rounded-2xl px-4 py-3">{error}</p>
 )}

 <button
 id="custom-order-submit-btn"
 type="submit"
 disabled={loading}
 className="btn-primary w-full py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {loading ? ' Submitting...' : ' Send My Request'}
 </button>
 </form>
 );
}
