"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Scissors, ShieldCheck, Truck, Sparkles, Star, MessageCircle, Heart } from "@/components/Icons";
import { store } from "@/lib/store";
import type { Product, HeroSlide, Feature, Review } from "@/lib/store";

export default function Home() {
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    setHeroSlides(store.get<HeroSlide>("hero"));
    setFeatures(store.get<Feature>("features"));
    setCategories(store.get<any>("categories"));
    setProducts(store.get<Product>("products"));
    setReviews(store.get<Review>("reviews"));
    const unsub = store.subscribe(() => {
      setHeroSlides(store.get<HeroSlide>("hero"));
      setFeatures(store.get<Feature>("features"));
      setCategories(store.get<any>("categories"));
      setProducts(store.get<Product>("products"));
      setReviews(store.get<Review>("reviews"));
    });
    return unsub;
  }, []);

  const menSlide = heroSlides.find(s => s.link?.includes("men")) || heroSlides[0];
  const womenSlide = heroSlides.find(s => s.link?.includes("women")) || heroSlides[1] || heroSlides[0];

  return (
    <>
      <section className="relative h-screen min-h-[700px] flex">
        <Link href={menSlide?.link || "/products/men"} className="relative flex-1 group overflow-hidden cursor-pointer">
          <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url('${menSlide?.img || "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&q=80"}')` }} />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <span className="text-[#C9A84C] text-sm font-medium uppercase tracking-[0.2em] mb-4">FaizTailor</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-3">{menSlide?.title || "Men's Wear"}</h2>
            <p className="text-gray-200 text-sm md:text-base text-center max-w-xs opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
              {menSlide?.subtitle || "Effortless essentials. Timeless style."}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 border-2 border-white/60 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-[#0B1D3A] transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-500">
              {menSlide?.cta || "Shop Now"} <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
        <div className="w-px bg-white/20 relative z-10" />
        <Link href={womenSlide?.link || "/products/women"} className="relative flex-1 group overflow-hidden cursor-pointer">
          <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url('${womenSlide?.img || "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=1200&q=80"}')` }} />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
            <span className="text-[#C9A84C] text-sm font-medium uppercase tracking-[0.2em] mb-4">FaizTailor</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-3">{womenSlide?.title || "Women's Wear"}</h2>
            <p className="text-gray-200 text-sm md:text-base text-center max-w-xs opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
              {womenSlide?.subtitle || "Comfort you'll love. Style you'll own."}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 border-2 border-white/60 text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-white hover:text-[#0B1D3A] transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-500">
              {womenSlide?.cta || "Shop Now"} <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/40 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      <section className="py-10 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {features.sort((a, b) => a.order - b.order).map(({ label, desc, icon }) => {
              const IconMap: Record<string, any> = { ShoppingBag, Scissors, ShieldCheck, Truck, Star, Heart };
              const Icon = IconMap[icon] || ShoppingBag;
              return (
                <div key={label} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-800">{label}</h4>
                    <p className="text-xs text-gray-400">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1D3A]">Shop by Category</h2>
              <p className="text-gray-500 mt-2">Explore our premium collections</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-[#C9A84C] font-medium text-sm hover:gap-2 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.sort((a, b) => a.order - b.order).map(({ name, href, img, items }) => (
              <Link key={name} href={href} className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{ backgroundImage: `url(${img})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-bold text-white">{name}</h3>
                  <p className="text-gray-300 text-xs mt-1">{items}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0B1D3A]">Featured Products</h2>
              <p className="text-gray-500 mt-2">Best selling designs this season</p>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-1 text-[#C9A84C] font-medium text-sm hover:gap-2 transition-all">
              Shop All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {products.slice(0, 8).map(({ name, price, img, id }) => (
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
                  <h3 className="font-medium text-gray-800 text-sm leading-snug line-clamp-2">{name}</h3>
                  <p className="text-[#C9A84C] font-bold text-base mt-1">{price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-[#0B1D3A] overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1920&q=80')", backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/20 text-[#C9A84C] px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Scissors className="w-4 h-4" /> Custom Tailoring
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">Get the Perfect Fit</h2>
          <p className="text-gray-300 text-lg max-w-xl mx-auto mb-8">
            Expert stitching with precise measurements. Visit our shop or book online.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/stitching" className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-8 py-3.5 rounded-full font-semibold hover:bg-[#d4b85a] transition-all">
              Book Stitching <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="https://wa.me/923152267487" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3.5 rounded-full font-medium hover:bg-white/10 transition-all">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[#0B1D3A] mb-2">What Our Customers Say</h2>
            <p className="text-gray-500">Trusted by hundreds of happy customers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map(({ name, text, rating }) => (
              <div key={name} className="bg-gray-50 rounded-2xl p-6">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">{text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0B1D3A] flex items-center justify-center text-white text-xs font-bold">{name[0]}</div>
                  <span className="text-sm font-medium text-gray-800">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#0B1D3A]">Follow Us on Instagram</h3>
              <p className="text-sm text-gray-500">@faiztailor</p>
            </div>
            <div className="flex gap-2">
              {[
                "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&q=80",
                "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=200&q=80",
                "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=200&q=80",
                "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=200&q=80",
                "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=200&q=80",
                "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=200&q=80",
              ].map((img, i) => (
                <div key={i} className="w-16 h-16 rounded-xl bg-cover bg-center shadow-sm hover:shadow-md transition-all hover:scale-105" style={{ backgroundImage: `url(${img})` }} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
