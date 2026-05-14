"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, ChevronDown, Search, User } from "@/components/Icons";

const megaMenu = [
  {
    label: "Men",
    href: "/products/men",
    columns: [
      {
        title: "Eastern Wear",
        links: [
          { label: "Shalwar Kameez", href: "/products/men" },
          { label: "Kurta Pajama", href: "/products/men" },
          { label: "Waistcoats", href: "/products/men" },
          { label: "Sherwanis", href: "/products/men" },
          { label: "Prince Coats", href: "/products/men" },
        ],
      },
      {
        title: "Western Wear",
        links: [
          { label: "Suits & Blazers", href: "/products/men" },
          { label: "Formal Shirts", href: "/products/men" },
          { label: "Casual Shirts", href: "/products/men" },
          { label: "Trousers", href: "/products/men" },
        ],
      },
      {
        title: "Accessories",
        links: [
          { label: "Ties & Cufflinks", href: "/products/men" },
          { label: "Belts & Wallets", href: "/products/men" },
          { label: "Perfumes", href: "/products/men" },
        ],
      },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&q=80",
      label: "New Collection",
    },
  },
  {
    label: "Women",
    href: "/products/women",
    columns: [
      {
        title: "Eastern Wear",
        links: [
          { label: "3 Piece Suits", href: "/products/women" },
          { label: "2 Piece Suits", href: "/products/women" },
          { label: "Kurtis", href: "/products/women" },
          { label: "Lehengas", href: "/products/women" },
        ],
      },
      {
        title: "Western Wear",
        links: [
          { label: "Co-ord Sets", href: "/products/women" },
          { label: "Tops & Bottoms", href: "/products/women" },
          { label: "Dresses", href: "/products/women" },
        ],
      },
      {
        title: "Accessories",
        links: [
          { label: "Scarves & Stoles", href: "/products/women" },
          { label: "Handbags", href: "/products/women" },
          { label: "Perfumes", href: "/products/women" },
        ],
      },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=400&q=80",
      label: "Bloom Collection",
    },
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Stitching", href: "/stitching" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  return (
    <nav className="bg-white text-gray-900 sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#0B1D3A] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-[#C9A84C]" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Faiz<span className="text-[#C9A84C]">Tailor</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-[#0B1D3A] hover:bg-gray-50 transition-all"
            >
              Home
            </Link>
            {megaMenu.map((item) =>
              item.columns ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveMega(item.label)}
                  onMouseLeave={() => setActiveMega(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-[#0B1D3A] hover:bg-gray-50 transition-all"
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
                  </Link>
                  {activeMega === item.label && (
                    <div className="absolute top-full left-0 w-[700px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 animate-in fade-in slide-in-from-top-2 z-50">
                      <div className="flex gap-8">
                        <div className="flex-1 grid grid-cols-3 gap-6">
                          {item.columns.map((col) => (
                            <div key={col.title}>
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] mb-3">
                                {col.title}
                              </h4>
                              <ul className="space-y-2">
                                {col.links.map((link) => (
                                  <li key={link.label}>
                                    <Link
                                      href={link.href}
                                      onClick={() => setActiveMega(null)}
                                      className="text-sm text-gray-600 hover:text-[#0B1D3A] hover:underline transition-all"
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        {item.image && (
                          <div className="w-48 shrink-0">
                            <Link href={item.href} onClick={() => setActiveMega(null)}>
                              <div className="relative h-48 rounded-xl overflow-hidden">
                                <div
                                  className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-500"
                                  style={{ backgroundImage: `url(${item.image.src})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-3 left-3 text-white">
                                  <p className="text-sm font-semibold">{item.image.label}</p>
                                  <p className="text-xs text-gray-300">Shop Now →</p>
                                </div>
                              </div>
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-[#0B1D3A] hover:bg-gray-50 transition-all"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link href="/admin/login" className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-sm text-gray-500 hover:text-[#0B1D3A] transition-colors">
              <User className="w-4 h-4" /> Login
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            <Link href="/" onClick={() => setMenuOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
              Home
            </Link>
            {megaMenu.map((item) =>
              item.columns ? (
                <div key={item.label}>
                  <div className="px-3 py-2 text-sm font-semibold text-[#C9A84C] uppercase tracking-wider">
                    {item.label}
                  </div>
                  {item.columns.map((col) => (
                    <div key={col.title} className="pl-4">
                      <div className="px-3 py-1.5 text-xs text-gray-400 uppercase">{col.title}</div>
                      {col.links.map((link) => (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="block pl-6 pr-3 py-2 text-sm text-gray-600 hover:text-[#0B1D3A] hover:bg-gray-50 rounded-lg"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
