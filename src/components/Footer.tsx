import Link from "next/link";
import { ShoppingBag, Phone, Mail, MapPin, Clock, Instagram, Facebook, MessageCircle, ChevronRight } from "@/components/Icons";

export default function Footer() {
  return (
    <footer className="bg-[#0B1D3A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-[#C9A84C]" />
              </div>
              <span className="text-xl font-bold">Faiz<span className="text-[#C9A84C]">Tailor</span></span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Premium quality readymade suits and custom stitching services for men and women. 
              Pakistani & Balochi designs that define elegance since 2015.
            </p>
            <div className="flex gap-3">
              {[
                { icon: MessageCircle, href: "https://wa.me/923152267487", color: "hover:bg-green-500" },
                { icon: Instagram, href: "#", color: "hover:bg-pink-500" },
                { icon: Facebook, href: "#", color: "hover:bg-blue-600" },
              ].map(({ icon: Icon, href, color }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:text-white ${color} transition-all`}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: "Men's Collection", href: "/products/men" },
                { label: "Women's Collection", href: "/products/women" },
                { label: "Design Gallery", href: "/gallery" },
                { label: "Stitching Service", href: "/stitching" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="flex items-center gap-1 text-gray-400 hover:text-[#C9A84C] text-sm transition-colors group">
                    <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] mb-5">Support</h3>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Contact Us", href: "/contact" },
                { label: "Customer Reviews", href: "/reviews" },
                { label: "Privacy Policy", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="flex items-center gap-1 text-gray-400 hover:text-[#C9A84C] text-sm transition-colors group">
                    <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#C9A84C] mb-5">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C9A84C] shrink-0" />
                <span>Shop #12, Main Bazaar, City Center</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <a href="tel:+923152267487" className="hover:text-[#C9A84C] transition-colors">+92 315 2267487</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Clock className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <span>Mon-Sat: 10AM - 9PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">&copy; {new Date().getFullYear()} FaizTailor. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>COD Available</span>
            <span>|</span>
            <span>Online Payment</span>
            <span>|</span>
            <span>Free Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
