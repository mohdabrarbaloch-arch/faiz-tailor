"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { store } from "@/lib/store";
import type { Product, Category as CatType } from "@/lib/store";
import { ArrowRight, Sparkles, MessageCircle } from "@/components/Icons";

export default function ProductsPage() {
  const [categories, setCategories] = useState<CatType[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setCategories(store.get<CatType>("categories"));
    setProducts(store.get<Product>("products"));
    const unsub = store.subscribe(() => {
      setCategories(store.get<CatType>("categories"));
      setProducts(store.get<Product>("products"));
    });
    return unsub;
  }, []);

  const catCards = categories.length > 0 ? categories.map(c => ({
    name: c.name, href: c.href, img: c.img, desc: c.items, count: "Featured"
  })) : [
    { name: "Men's Collection", href: "/products/men", img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80", desc: "Shalwar Kameez, Kurta, Sherwani, Suits & more", count: "24+ Designs" },
    { name: "Women's Collection", href: "/products/women", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=800&q=80", desc: "Suits, Lehengas, Kurtis, Co-ord sets & more", count: "30+ Designs" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white px-3 py-1.5 rounded-full text-xs font-medium mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" /> Premium Collection
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white">Our Collection</h1>
              <p className="text-gray-300 mt-2 max-w-xl">Explore our premium range of readymade suits and traditional designs</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {catCards.map(({ name, href, img, desc, count }) => (
              <Link key={name} href={href} className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-flex items-center gap-1 text-[#C9A84C] text-xs font-medium bg-black/30 px-2.5 py-1 rounded-full mb-2">
                    <Sparkles className="w-3 h-3" /> {count}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
                  <p className="text-gray-300 text-sm mb-3">{desc}</p>
                  <span className="inline-flex items-center gap-1 text-[#C9A84C] font-medium text-sm group-hover:gap-2 transition-all">
                    Shop Now <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1D3A]">Featured Products</h2>
              <p className="text-gray-500 text-sm mt-1">Best selling designs this season</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.map(({ name, price, img, id }) => (
              <div key={id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-72 overflow-hidden">
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all" />
                  <a href={`https://wa.me/923152267487?text=Hi%20Faiz!%20I%20want%20to%20order%20${encodeURIComponent(name)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="absolute bottom-3 left-3 right-3 bg-white text-gray-800 py-2.5 rounded-xl text-sm font-semibold text-center opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg">
                    <MessageCircle className="w-4 h-4 inline mr-1 text-green-500" /> Order Now
                  </a>
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-gray-800 text-sm line-clamp-2">{name}</h3>
                  <p className="text-[#C9A84C] font-bold text-base mt-1">{price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
