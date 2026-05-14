"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Lock, User, ShoppingBag, Eye, EyeOff, LogIn, AlertCircle } from "@/components/Icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 4000);
    return () => clearInterval(t);
  }, [mounted]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await signInWithEmailAndPassword(auth, email, password);
      localStorage.setItem("adminAuth", "true");
      router.push("/admin/dashboard");
    } catch (err: any) {
      const msg =
        err.code === "auth/user-not-found" || err.code === "auth/invalid-credential"
          ? "Invalid email or password."
          : err.code === "auth/too-many-requests"
          ? "Too many attempts. Try again later."
          : "Login failed. Check your credentials.";
      setError(msg);
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#0B1D3A]">
        {[
          {
            img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80",
            title: "Premium Collection",
            desc: "Curated for the discerning gentleman",
          },
          {
            img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=800&q=80",
            title: "Elegant Designs",
            desc: "Pakistani & Balochi heritage",
          },
          {
            img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
            title: "Expert Tailoring",
            desc: "Perfect fit, every time",
          },
        ].map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-1000 ${step === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
          >
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${s.img})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="absolute bottom-12 left-12 right-12">
              <div className={`transition-all duration-700 delay-300 ${step === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                <span className="text-[#C9A84C] text-xs uppercase tracking-[0.15em] font-medium">FaizTailor Admin</span>
                <h3 className="text-white text-2xl font-bold mt-2">{s.title}</h3>
                <p className="text-gray-300 text-sm mt-1">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-12 right-12 flex gap-2 z-10">
          {[0, 1, 2].map((i) => (
            <button key={i} onClick={() => setStep(i)}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${step === i ? "bg-[#C9A84C] w-6" : "bg-white/40 hover:bg-white/60"}`}
            />
          ))}
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-10 text-center lg:text-left">
            <div className="w-14 h-14 rounded-2xl bg-[#0B1D3A] flex items-center justify-center mx-auto lg:mx-0 mb-5 shadow-lg shadow-[#0B1D3A]/20">
              <ShoppingBag className="w-7 h-7 text-[#C9A84C]" />
            </div>
            <h1 className="text-3xl font-bold text-[#0B1D3A]">Welcome Back</h1>
            <p className="text-gray-500 mt-1.5">Sign in to your admin dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <div className="relative group">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C9A84C] transition-colors" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all text-sm placeholder:text-gray-400"
                  placeholder="faiz@tailor.com"
                  required
                  autoFocus
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C9A84C] transition-colors" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 bg-white focus:border-[#C9A84C] focus:ring-2 focus:ring-[#C9A84C]/20 outline-none transition-all text-sm placeholder:text-gray-400"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className={`flex items-center gap-2 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl transition-all duration-500 ${error ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none absolute"}`}>
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full bg-[#0B1D3A] text-white py-3.5 rounded-xl font-semibold hover:bg-[#1a3a6a] transition-all disabled:opacity-70 overflow-hidden group"
            >
              <span className={`flex items-center justify-center gap-2 transition-all duration-300 ${loading ? "opacity-0 scale-75" : "opacity-100"}`}>
                <LogIn className="w-4 h-4" /> Sign In
              </span>
              {loading && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </span>
              )}
            </button>

            <div className="text-center">
              <a href="/" className="text-sm text-gray-400 hover:text-[#0B1D3A] transition-colors">
                ← Back to Website
              </a>
            </div>
          </form>

          <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
            <p className="text-xs text-gray-400 text-center">
              Demo: <span className="font-medium text-gray-600">faiz@tailor.com</span> / <span className="font-medium text-gray-600">faiz123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
