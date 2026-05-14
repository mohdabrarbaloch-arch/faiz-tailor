"use client";
import { useState, useEffect } from "react";
import { Scissors, Ruler, User, Phone, MessageCircle } from "@/components/Icons";
import { store } from "@/lib/store";
import type { StitchingService } from "@/lib/store";

const measurementFields = [
  { label: "Shoulder", name: "shoulder", unit: "inches" },
  { label: "Chest", name: "chest", unit: "inches" },
  { label: "Waist", name: "waist", unit: "inches" },
  { label: "Hips", name: "hips", unit: "inches" },
  { label: "Shirt Length", name: "shirtLength", unit: "inches" },
  { label: "Arm Length", name: "armLength", unit: "inches" },
  { label: "Neck", name: "neck", unit: "inches" },
  { label: "Trouser Length", name: "trouserLength", unit: "inches" },
];

export default function StitchingPage() {
  const [services, setServices] = useState<StitchingService[]>([]);
  const [form, setForm] = useState({ name: "", phone: "", dressType: "shalwar-kameez", fabric: "", notes: "" });
  const [measurements, setMeasurements] = useState<Record<string, string>>({});

  useEffect(() => {
    setServices(store.get<StitchingService>("stitching"));
    const unsub = store.subscribe(() => setServices(store.get<StitchingService>("stitching")));
    return unsub;
  }, []);

  const updateMeasurement = (name: string, value: string) => {
    setMeasurements((prev) => ({ ...prev, [name]: value }));
  };

  const whatsappMessage = () => {
    const details = [
      `*New Stitching Order*`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Dress Type: ${form.dressType}`,
      `Fabric: ${form.fabric || "Not specified"}`,
      `Notes: ${form.notes || "N/A"}`,
      `*Measurements:*`,
      ...measurementFields
        .filter((f) => measurements[f.name])
        .map((f) => `${f.label}: ${measurements[f.name]} ${f.unit}`),
    ].join("\n");
    return `https://wa.me/923152267487?text=${encodeURIComponent(details)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0B1D3A] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-[#C9A84C]/20 text-[#C9A84C] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Scissors className="w-4 h-4" /> Custom Stitching
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Get the Perfect Fit</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Expert tailoring with precise measurements for men and women</p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-[#0B1D3A] mb-6">Place Your Stitching Order</h2>
              <div className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="Your name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="03XX-XXXXXXX" />
                    </div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Dress Type</label>
                    <select value={form.dressType} onChange={(e) => setForm({ ...form, dressType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all bg-white">
                      {services.map(s => (
                        <option key={s.id} value={s.label.toLowerCase().replace(/\s+/g, "-")}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Fabric Preference</label>
                    <input type="text" value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all" placeholder="e.g., Cotton, Lawn, Velvet" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                    <Ruler className="w-4 h-4" /> Measurements (inches)
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {measurementFields.map(({ label, name, unit }) => (
                      <div key={name}>
                        <label className="block text-xs text-gray-500 mb-1">{label}</label>
                        <input type="number" value={measurements[name] || ""} onChange={(e) => updateMeasurement(name, e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-[#C9A84C] outline-none transition-all text-sm" placeholder={unit} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Special Notes</label>
                  <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#C9A84C] outline-none transition-all" placeholder="Any specific requirements or design references..." />
                </div>
                <a href={whatsappMessage()} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-green-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-green-600 transition-all text-base">
                  <MessageCircle className="w-5 h-5" /> Send Order via WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm sticky top-24">
              <h3 className="text-lg font-bold text-[#0B1D3A] mb-4">Stitching Services</h3>
              <div className="space-y-3">
                {services.map(({ label, price }) => (
                  <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-gray-700">{label}</span>
                    <span className="text-[#C9A84C] font-semibold text-sm">{price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-[#0B1D3A]/5 rounded-xl">
                <p className="text-sm text-gray-600">Prices may vary based on fabric and design complexity. Visit our shop for a detailed consultation.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
