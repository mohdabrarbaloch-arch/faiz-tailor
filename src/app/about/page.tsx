import { Scissors, Star, Heart, Users } from "@/components/Icons";

const stats = [
  { icon: Star, value: "8+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Happy Customers" },
  { icon: Scissors, value: "1000+", label: "Suits Stitched" },
  { icon: Heart, value: "200+", label: "Unique Designs" },
];

const values = [
  { title: "Quality First", desc: "We never compromise on fabric quality and stitching precision." },
  { title: "Customer Satisfaction", desc: "Your happiness is our success. We go the extra mile for the perfect fit." },
  { title: "Traditional Excellence", desc: "Preserving Pakistani and Balochi heritage through every stitch." },
  { title: "On-Time Delivery", desc: "We value your time and always deliver as promised." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">About FaizTailor</h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Where tradition meets elegance — your trusted destination for premium readymade suits and custom tailoring
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-[#0B1D3A] mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  FaizTailor started with a simple vision — to provide premium quality clothing
                  that combines traditional Pakistani and Balochi designs with modern elegance.
                  Founded by Faiz, a passionate tailor with over 8 years of experience, our journey
                  began in a small shop and has grown into a trusted name for quality suits and stitching.
                </p>
                <p>
                  We specialize in both readymade suits and custom stitching for men and women.
                  Our extensive collection features everything from classic shalwar kameez to
                  intricate Balochi embroidered designs, each piece crafted with attention to detail.
                </p>
                <p>
                  At FaizTailor, every stitch tells a story of dedication, craftsmanship, and
                  the rich cultural heritage of Pakistan and Balochistan.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url(https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80)" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-[#C9A84C]" />
                </div>
                <div className="text-3xl font-bold text-[#0B1D3A]">{value}</div>
                <div className="text-gray-500 text-sm mt-1">{label}</div>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-bold text-[#0B1D3A] text-center mb-10">Our Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-bold text-[#0B1D3A] mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
