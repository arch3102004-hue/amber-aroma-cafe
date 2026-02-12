
import React, { useState, useRef } from 'react';
import { Review } from '../types';

const Feedback: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'r1',
      name: 'Anjali Sharma',
      rating: 5,
      comment: 'The Persian Tea is absolutely magical! Loved the ambiance and warm service.',
      date: '2024-03-15',
      image: 'https://picsum.photos/id/64/100/100'
    },
    {
      id: 'r2',
      name: 'Rohan Verma',
      rating: 4,
      comment: 'Best Saffron Cake in the city. The Pasta was a bit spicy for me but overall great experience.',
      date: '2024-03-10',
      image: 'https://picsum.photos/id/101/100/100'
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: '',
    image: null as string | null
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerCamera = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.comment) return;

    const newReview: Review = {
      id: Date.now().toString(),
      name: formData.name,
      rating: formData.rating,
      comment: formData.comment,
      image: formData.image || undefined,
      date: new Date().toISOString().split('T')[0]
    };

    setReviews([newReview, ...reviews]);
    setFormData({ name: '', rating: 5, comment: '', image: null });
  };

  return (
    <section id="reviews" className="py-20 bg-amber-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-amber-100">
            <h3 className="text-3xl font-serif font-bold text-stone-900 mb-6">Leave a Review</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1">Star Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({...formData, rating: star})}
                        className={`text-3xl transition-transform hover:scale-110 ${formData.rating >= star ? 'text-amber-500' : 'text-stone-300'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-right">
                  <label className="block text-sm font-semibold text-stone-700 mb-1">Add Photo</label>
                  <button 
                    type="button"
                    onClick={triggerCamera}
                    className="p-3 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition-all shadow-sm active:scale-90"
                    title="Click to take a photo"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                  <input 
                    type="file" 
                    accept="image/*"
                    capture="environment"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              </div>

              {formData.image && (
                <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-amber-500 shadow-md">
                   <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                   <button 
                    type="button"
                    onClick={() => setFormData({...formData, image: null})}
                    className="absolute top-0 right-0 bg-red-500 text-white p-1 text-[10px] rounded-bl"
                   >
                     Remove
                   </button>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-1">Your Message</label>
                <textarea 
                  rows={4}
                  value={formData.comment}
                  onChange={(e) => setFormData({...formData, comment: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="Share your experience..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-amber-800 text-white font-bold py-4 rounded-xl hover:bg-amber-900 transition-all shadow-lg active:scale-95"
              >
                Post Review
              </button>
            </form>
          </div>

          {/* List */}
          <div>
            <div className="flex justify-between items-end mb-8">
               <div>
                  <h3 className="text-sm font-bold tracking-widest text-amber-700 uppercase">Guest Experience</h3>
                  <h2 className="text-4xl font-serif font-bold text-stone-900">What People Say</h2>
               </div>
               <div className="text-amber-500 font-bold text-2xl">
                 ★ { (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) } / 5.0
               </div>
            </div>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-amber-100/50 shadow-sm animate-fade-in">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      {review.image ? (
                        <img src={review.image} className="w-12 h-12 rounded-full object-cover shadow-inner" alt={review.name} />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                          {review.name[0]}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-stone-900">{review.name}</h4>
                        <p className="text-xs text-stone-400">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex text-amber-500 text-sm">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i}>{i < review.rating ? '★' : '☆'}</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-stone-600 leading-relaxed italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
