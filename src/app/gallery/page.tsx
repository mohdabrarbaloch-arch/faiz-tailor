"use client";
import { useState } from "react";
import { Sparkles, Search } from "@/components/Icons";

const designs = [
  { title: "Balochi Embroidery Suit", category: "balochi", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=600&q=80", desc: "Traditional Balochi needlework with mirror work" },
  { title: "Pakistani Lawn Collection", category: "pakistani", img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80", desc: "Summer special printed lawn suits" },
  { title: "Balochi Heavy Work", category: "balochi", img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80", desc: "Intricate Balochi embroidery for special occasions" },
  { title: "Pakistani Smok Design", category: "pakistani", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=600&q=80", desc: "Classic smok embroidery patterns" },
  { title: "Balochi Traditional Dress", category: "balochi", img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80", desc: "Authentic Balochi attire with traditional motifs" },
  { title: "Pakistani Bridal Wear", category: "pakistani", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80", desc: "Premium bridal collections" },
  { title: "Balochi Cap & Accessories", category: "balochi", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80", desc: "Handcrafted Balochi caps and accessories" },
  { title: "Pakistani Casual Wear", category: "pakistani", img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80", desc: "Everyday casual Pakistani suits" },
];

const categories = ["all", "pakistani", "balochi"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all" ? designs : designs.filter((d) => d.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/20 text-[#C9A84C] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" /> Design Gallery
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Our Design Gallery</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Explore our exclusive collection of Pakistani and Balochi designs
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all capitalize ${
                  activeCategory === cat
                    ? "bg-[#0B1D3A] text-white shadow-lg"
                    : "bg-white text-gray-600 hover:bg-gray-100 shadow-sm"
                }`}
              >
                {cat === "all" ? "All Designs" : cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(({ title, img, desc }) => (
              <div key={title} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${img})` }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-[#0B1D3A] mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
