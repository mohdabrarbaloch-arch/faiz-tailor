"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { store } from "@/lib/store";
import type { Product } from "@/lib/store";
import { Shirt } from "@/components/Icons";

const categoryNames: Record<string, string> = {
  men: "Men's Collection",
  women: "Women's Collection",
};

export default function CategoryPage() {
  const params = useParams();
  const category = params.category as string;
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const all = store.get<Product>("products");
    setProducts(all.filter(p => p.category === category));
    const unsub = store.subscribe(() => {
      const updated = store.get<Product>("products");
      setProducts(updated.filter(p => p.category === category));
    });
    return unsub;
  }, [category]);

  const catName = categoryNames[category] || "Collection";

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="text-[#C9A84C] text-sm hover:underline mb-4 inline-block">
            &larr; All Collections
          </Link>
          <h1 className="text-4xl font-bold text-white">{catName}</h1>
          <p className="text-gray-300 mt-2">{products.length} designs available</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.length === 0 ? (
            <div className="text-center py-20">
              <Shirt className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-400">No products yet</h2>
              <p className="text-gray-400 mt-2">Check back soon for new arrivals</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(({ name, price, img, id }) => (
                <div key={id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-72 overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${img})` }} />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-[#0B1D3A] text-lg mb-1">{name}</h3>
                    <p className="text-[#C9A84C] font-bold text-lg">{price}</p>
                    <a href={`https://wa.me/923152267487?text=Hi%20Faiz!%20I%20want%20to%20order%20${encodeURIComponent(name)}`}
                      target="_blank" rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-green-600 transition-all">
                      Order on WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
