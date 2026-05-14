"use client";
import { useState, useEffect } from "react";
import { Star, MessageCircle } from "@/components/Icons";
import { store } from "@/lib/store";
import type { Review } from "@/lib/store";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({ name: "", rating: 5, text: "" });

  useEffect(() => {
    setReviews(store.get<Review>("reviews"));
    const unsub = store.subscribe(() => setReviews(store.get<Review>("reviews")));
    return unsub;
  }, []);

  const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : "0.0";

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Customer Reviews</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">See what our customers say about us</p>
          </div>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <div className="text-center">
              <div className="text-5xl font-bold text-[#C9A84C]">{avgRating}</div>
              <div className="flex items-center gap-0.5 mt-1 justify-center">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-5 h-5 ${parseInt(avgRating) >= s ? "text-[#C9A84C] fill-[#C9A84C]" : "text-gray-400"}`} />
                ))}
              </div>
              <p className="text-gray-400 text-sm mt-1">{reviews.length} reviews</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {reviews.map(({ name, rating, text, date }) => (
                <div key={`${name}-${text}`} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#0B1D3A] flex items-center justify-center text-white font-bold text-sm">{name[0]}</div>
                      <div>
                        <h4 className="font-semibold text-[#0B1D3A]">{name}</h4>
                        <p className="text-xs text-gray-400">{date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`w-4 h-4 ${s <= rating ? "text-[#C9A84C] fill-[#C9A84C]" : "text-gray-300"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm sticky top-24">
              <h3 className="text-xl font-bold text-[#0B1D3A] mb-4">Leave a Review</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button key={s} onClick={() => setForm({ ...form, rating: s })}>
                        <Star className={`w-8 h-8 cursor-pointer transition-colors ${s <= form.rating ? "text-[#C9A84C] fill-[#C9A84C]" : "text-gray-300"}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                  <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="Share your experience..." />
                </div>
                <a href={`https://wa.me/923152267487?text=${encodeURIComponent(`New Review from ${form.name} (${form.rating}★): ${form.text}`)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full bg-[#0B1D3A] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1a3a6a] transition-all">
                  <MessageCircle className="w-5 h-5" /> Submit via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
