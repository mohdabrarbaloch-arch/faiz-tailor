import { Phone, Mail, MapPin, Clock, MessageCircle, Instagram, Facebook } from "@/components/Icons";

const contactInfo = [
  { icon: MapPin, label: "Address", value: "Shop #12, Main Bazaar, City Center, Pakistan" },
  { icon: Phone, label: "Phone", value: "+92 315 2267487", href: "tel:+923152267487" },
  { icon: Mail, label: "Email", value: "info@faiztailor.com", href: "mailto:info@faiztailor.com" },
  { icon: Clock, label: "Business Hours", value: "Mon - Sat: 10:00 AM - 9:00 PM\nSunday: Closed" },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Get in touch for orders, inquiries, or a free consultation
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1D3A] mb-8">Get in Touch</h2>
            <div className="space-y-6">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1D3A] mb-1">{label}</h3>
                    {href ? (
                      <a href={href} className="text-gray-600 hover:text-[#C9A84C] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-gray-600 whitespace-pre-line">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <h3 className="font-semibold text-[#0B1D3A] mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: MessageCircle, href: "https://wa.me/923152267487", label: "WhatsApp", color: "bg-green-500 hover:bg-green-600" },
                  { icon: Instagram, href: "#", label: "Instagram", color: "bg-pink-500 hover:bg-pink-600" },
                  { icon: Facebook, href: "#", label: "Facebook", color: "bg-blue-600 hover:bg-blue-700" },
                ].map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white transition-all hover:-translate-y-0.5`}
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#0B1D3A] mb-6">Send a Message</h2>
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="Full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="03XX-XXXXXXX" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Your Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="Tell us what you need..." />
              </div>
              <a
                href="https://wa.me/923152267487"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-[#0B1D3A] text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-[#1a3a6a] transition-all text-base"
              >
                <MessageCircle className="w-5 h-5" /> Send via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="h-80 bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center bg-[#0B1D3A]/80">
          <div className="text-center text-white">
            <MapPin className="w-8 h-8 text-[#C9A84C] mx-auto mb-2" />
            <p className="text-lg font-medium">Shop #12, Main Bazaar, City Center</p>
            <p className="text-gray-300">Visit us for a personal consultation</p>
          </div>
        </div>
      </section>
    </div>
  );
}
