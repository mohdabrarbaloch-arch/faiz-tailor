"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { store } from "@/lib/store";
import type { Product, HeroSlide, Category, StitchingService, Feature, Review } from "@/lib/store";
import {
  Package, ShoppingBag, Star, Eye, LogOut, Plus, Trash2, Image, Edit3, Save,
  Upload, Grid, Layers, FileText, X, ChevronDown, AlertTriangle, Download,
  RefreshCw, Copy, Check, ImagePlus, GripVertical, Settings2, Shirt
} from "@/components/Icons";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: Grid },
  { id: "products", label: "Products", icon: Package },
  { id: "hero", label: "Hero Section", icon: Image },
  { id: "categories", label: "Categories", icon: Layers },
  { id: "stitching", label: "Stitching", icon: Shirt },
  { id: "features", label: "Features", icon: Star },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "settings", label: "Settings", icon: Settings2 },
];

function ImageUpload({ value: raw, onChange, label }: { value?: string; onChange: (v: string) => void; label?: string }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<"url" | "file">("url");
  const value = raw ?? "";
  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>}
      <div className="flex gap-2 mb-2">
        <button onClick={() => setMode("url")} className={`text-xs px-3 py-1 rounded-lg ${mode === "url" ? "bg-[#0B1D3A] text-white" : "bg-gray-100 text-gray-600"}`}>URL</button>
        <button onClick={() => setMode("file")} className={`text-xs px-3 py-1 rounded-lg ${mode === "file" ? "bg-[#0B1D3A] text-white" : "bg-gray-100 text-gray-600"}`}>Upload</button>
      </div>
      {mode === "url" ? (
        <div className="flex gap-2">
          <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="flex-1 px-3 py-2 rounded-xl border border-gray-200 focus:border-[#C9A84C] outline-none text-sm" placeholder="https://..." />
        </div>
      ) : (
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="image/*" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) { const reader = new FileReader(); reader.onload = (ev) => onChange(ev.target?.result as string || value); reader.readAsDataURL(file); }
          }} className="hidden" />
          <button onClick={() => fileRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-600 hover:bg-gray-200">
            <Upload className="w-4 h-4" /> Choose File
          </button>
        </div>
      )}
      {value && <div className="mt-2 w-20 h-20 rounded-lg bg-cover bg-center border" style={{ backgroundImage: `url(${value})` }} />}
    </div>
  );
}

function ConfirmModal({ open, onClose, onConfirm, title, message }: { open: boolean; onClose: () => void; onConfirm: () => void; title: string; message: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm mx-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 mb-3"><AlertTriangle className="w-6 h-6 text-red-500" /><h3 className="text-lg font-bold text-[#0B1D3A]">{title}</h3></div>
        <p className="text-gray-600 text-sm mb-6">{message}</p>
        <div className="flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200">Cancel</button>
          <button onClick={() => { onConfirm(); onClose(); }} className="px-4 py-2 text-sm rounded-xl bg-red-500 text-white hover:bg-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}

function Toast({ message, type, onClose }: { message: string; type: "success" | "error"; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 2000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-bounce ${type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>
      {type === "success" && <Check className="w-4 h-4 inline mr-2" />}{message}
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("overview");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [confirm, setConfirm] = useState<{ title: string; message: string; onConfirm: () => void } | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [stitchingServices, setStitchingServices] = useState<StitchingService[]>([]);
  const [features, setFeatures] = useState<Feature[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const loadAll = () => {
    setProducts(store.get<Product>("products"));
    setHeroSlides(store.get<HeroSlide>("hero"));
    setCategories(store.get<Category>("categories"));
    setStitchingServices(store.get<StitchingService>("stitching"));
    setFeatures(store.get<Feature>("features"));
    setReviews(store.get<Review>("reviews"));
  };

  useEffect(() => {
    const local = localStorage.getItem("adminAuth");
    if (local !== "true") { router.push("/admin/login"); return; }
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) { localStorage.removeItem("adminAuth"); router.push("/admin/login"); return; }
      setIsAuth(true);
      loadAll();
    });
    const unsubStore = store.subscribe(loadAll);
    return () => { unsub(); unsubStore(); };
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("adminAuth");
    router.push("/admin/login");
  };
  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ message, type });

  // Product CRUD
  const [productForm, setProductForm] = useState<Partial<Product>>({});
  const [editingProduct, setEditingProduct] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const openProductForm = (product?: Product) => {
    if (product) { setProductForm(product); setEditingProduct(product.id); }
    else { setProductForm({ name: "", price: "", category: "men", img: "", description: "", createdAt: new Date().toISOString() }); setEditingProduct(null); }
    setShowProductForm(true);
  };
  const saveProduct = () => {
    if (!productForm.name || !productForm.price) return;
    if (editingProduct) { store.update<Product>("products", editingProduct, productForm); showToast("Product updated"); }
    else { store.add<Product>("products", { id: Date.now().toString(), ...productForm } as Product); showToast("Product added"); }
    setShowProductForm(false);
  };

  // Hero CRUD
  const [heroForm, setHeroForm] = useState<Partial<HeroSlide>>({});
  const [editingHero, setEditingHero] = useState<string | null>(null);
  const [showHeroForm, setShowHeroForm] = useState(false);
  const openHeroForm = (slide?: HeroSlide) => {
    if (slide) { setHeroForm(slide); setEditingHero(slide.id); }
    else { setHeroForm({ title: "", subtitle: "", cta: "Shop Now", link: "", img: "", order: heroSlides.length }); setEditingHero(null); }
    setShowHeroForm(true);
  };
  const saveHero = () => {
    if (!heroForm.title) return;
    if (editingHero) { store.update<HeroSlide>("hero", editingHero, heroForm); showToast("Hero slide updated"); }
    else { store.add<HeroSlide>("hero", { id: Date.now().toString(), ...heroForm } as HeroSlide); showToast("Hero slide added"); }
    setShowHeroForm(false);
  };

  // Category CRUD
  const [catForm, setCatForm] = useState<Partial<Category>>({});
  const [editingCat, setEditingCat] = useState<string | null>(null);
  const [showCatForm, setShowCatForm] = useState(false);
  const openCatForm = (cat?: Category) => {
    if (cat) { setCatForm(cat); setEditingCat(cat.id); }
    else { setCatForm({ name: "", href: "", img: "", items: "", order: categories.length }); setEditingCat(null); }
    setShowCatForm(true);
  };
  const saveCat = () => {
    if (!catForm.name) return;
    if (editingCat) { store.update<Category>("categories", editingCat, catForm); showToast("Category updated"); }
    else { store.add<Category>("categories", { id: Date.now().toString(), ...catForm } as Category); showToast("Category added"); }
    setShowCatForm(false);
  };

  // Stitching CRUD
  const [stitchForm, setStitchForm] = useState<Partial<StitchingService>>({});
  const [editingStitch, setEditingStitch] = useState<string | null>(null);
  const [showStitchForm, setShowStitchForm] = useState(false);
  const openStitchForm = (s?: StitchingService) => {
    if (s) { setStitchForm(s); setEditingStitch(s.id); }
    else { setStitchForm({ label: "", price: "", description: "" }); setEditingStitch(null); }
    setShowStitchForm(true);
  };
  const saveStitch = () => {
    if (!stitchForm.label) return;
    if (editingStitch) { store.update<StitchingService>("stitching", editingStitch, stitchForm); showToast("Service updated"); }
    else { store.add<StitchingService>("stitching", { id: Date.now().toString(), ...stitchForm } as StitchingService); showToast("Service added"); }
    setShowStitchForm(false);
  };

  // Feature CRUD
  const [featureForm, setFeatureForm] = useState<Partial<Feature>>({});
  const [editingFeature, setEditingFeature] = useState<string | null>(null);
  const [showFeatureForm, setShowFeatureForm] = useState(false);
  const openFeatureForm = (f?: Feature) => {
    if (f) { setFeatureForm(f); setEditingFeature(f.id); }
    else { setFeatureForm({ label: "", desc: "", icon: "ShoppingBag", order: features.length }); setEditingFeature(null); }
    setShowFeatureForm(true);
  };
  const saveFeature = () => {
    if (!featureForm.label) return;
    if (editingFeature) { store.update<Feature>("features", editingFeature, featureForm); showToast("Feature updated"); }
    else { store.add<Feature>("features", { id: Date.now().toString(), ...featureForm } as Feature); showToast("Feature added"); }
    setShowFeatureForm(false);
  };

  // Review CRUD
  const [reviewForm, setReviewForm] = useState<Partial<Review>>({});
  const [editingReview, setEditingReview] = useState<string | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const openReviewForm = (r?: Review) => {
    if (r) { setReviewForm(r); setEditingReview(r.id); }
    else { setReviewForm({ name: "", text: "", rating: 5, date: "Just now" }); setEditingReview(null); }
    setShowReviewForm(true);
  };
  const saveReview = () => {
    if (!reviewForm.name || !reviewForm.text) return;
    if (editingReview) { store.update<Review>("reviews", editingReview, reviewForm); showToast("Review updated"); }
    else { store.add<Review>("reviews", { id: Date.now().toString(), ...reviewForm } as Review); showToast("Review added"); }
    setShowReviewForm(false);
  };

  // Settings
  const [importText, setImportText] = useState("");
  const handleExport = () => {
    const json = store.exportAll();
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `faiztailor-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast("Data exported");
  };
  const handleImport = () => {
    if (store.importAll(importText)) { showToast("Data imported"); setImportText(""); }
    else { showToast("Invalid JSON", "error"); }
  };
  const handleReset = () => {
    setConfirm({ title: "Reset All Data?", message: "This will delete all data and restore defaults. This cannot be undone!", onConfirm: () => { store.resetAll(); showToast("Data reset to defaults"); } });
  };

  if (!isAuth) return null;

  const stats = [
    { label: "Products", value: products.length, icon: Package, color: "bg-blue-500" },
    { label: "Hero Slides", value: heroSlides.length, icon: Image, color: "bg-purple-500" },
    { label: "Categories", value: categories.length, icon: Layers, color: "bg-green-500" },
    { label: "Services", value: stitchingServices.length, icon: Shirt, color: "bg-amber-500" },
    { label: "Features", value: features.length, icon: Star, color: "bg-pink-500" },
    { label: "Reviews", value: reviews.length, icon: Star, color: "bg-teal-500" },
  ];

  const inputCls = "w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#C9A84C] outline-none text-sm";
  const labelCls = "block text-sm font-medium text-gray-700 mb-1";
  const btnCls = "bg-[#0B1D3A] text-white px-5 py-2.5 rounded-xl font-medium hover:bg-[#1a3a6a] transition-all text-sm";
  const btnGold = "bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm";
  const btnOutline = "bg-gray-100 text-gray-600 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-200 transition-all text-sm";

  const renderProductForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingProduct ? "Edit Product" : "New Product"}</h3>
        <button onClick={() => setShowProductForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className={labelCls}>Product Name</label>
          <input type="text" value={productForm.name || ""} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className={inputCls} placeholder="e.g. Black Linen Suit" />
        </div>
        <div>
          <label className={labelCls}>Price</label>
          <input type="text" value={productForm.price || ""} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} className={inputCls} placeholder="e.g. PKR 3,500" />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <select value={productForm.category || "men"} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className={inputCls}>
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Description</label>
          <input type="text" value={productForm.description || ""} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className={inputCls} placeholder="Short description" />
        </div>
      </div>
      <ImageUpload value={productForm.img} onChange={(v) => setProductForm({ ...productForm, img: v })} label="Product Image" />
      <div className="flex gap-3 mt-6">
        <button onClick={saveProduct} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowProductForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  const renderHeroForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingHero ? "Edit Hero Slide" : "New Slide"}</h3>
        <button onClick={() => setShowHeroForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div><label className={labelCls}>Title</label><input type="text" value={heroForm.title || ""} onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })} className={inputCls} placeholder="e.g. Men's Wear" /></div>
        <div><label className={labelCls}>Subtitle</label><input type="text" value={heroForm.subtitle || ""} onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })} className={inputCls} placeholder="e.g. Timeless style" /></div>
        <div><label className={labelCls}>CTA Text</label><input type="text" value={heroForm.cta || ""} onChange={(e) => setHeroForm({ ...heroForm, cta: e.target.value })} className={inputCls} placeholder="e.g. Shop Now" /></div>
        <div><label className={labelCls}>Link</label><input type="text" value={heroForm.link || ""} onChange={(e) => setHeroForm({ ...heroForm, link: e.target.value })} className={inputCls} placeholder="e.g. /products/men" /></div>
        <div><label className={labelCls}>Order</label><input type="number" value={heroForm.order ?? 0} onChange={(e) => setHeroForm({ ...heroForm, order: parseInt(e.target.value) || 0 })} className={inputCls} /></div>
      </div>
      <ImageUpload value={heroForm.img} onChange={(v) => setHeroForm({ ...heroForm, img: v })} label="Slide Image" />
      <div className="flex gap-3 mt-6">
        <button onClick={saveHero} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowHeroForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  const renderCatForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingCat ? "Edit Category" : "New Category"}</h3>
        <button onClick={() => setShowCatForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div><label className={labelCls}>Category Name</label><input type="text" value={catForm.name || ""} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} className={inputCls} placeholder="e.g. Men's Eastern" /></div>
        <div><label className={labelCls}>Link / Href</label><input type="text" value={catForm.href || ""} onChange={(e) => setCatForm({ ...catForm, href: e.target.value })} className={inputCls} placeholder="e.g. /products/men" /></div>
        <div><label className={labelCls}>Items (comma separated)</label><input type="text" value={catForm.items || ""} onChange={(e) => setCatForm({ ...catForm, items: e.target.value })} className={inputCls} placeholder="e.g. Suits . Blazers . Shirts" /></div>
        <div><label className={labelCls}>Order</label><input type="number" value={catForm.order ?? 0} onChange={(e) => setCatForm({ ...catForm, order: parseInt(e.target.value) || 0 })} className={inputCls} /></div>
      </div>
      <ImageUpload value={catForm.img} onChange={(v) => setCatForm({ ...catForm, img: v })} label="Category Image" />
      <div className="flex gap-3 mt-6">
        <button onClick={saveCat} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowCatForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  const renderStitchForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingStitch ? "Edit Service" : "New Service"}</h3>
        <button onClick={() => setShowStitchForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div><label className={labelCls}>Service Label</label><input type="text" value={stitchForm.label || ""} onChange={(e) => setStitchForm({ ...stitchForm, label: e.target.value })} className={inputCls} placeholder="e.g. Shalwar Kameez" /></div>
        <div><label className={labelCls}>Price</label><input type="text" value={stitchForm.price || ""} onChange={(e) => setStitchForm({ ...stitchForm, price: e.target.value })} className={inputCls} placeholder="e.g. from PKR 1,500" /></div>
        <div className="sm:col-span-2"><label className={labelCls}>Description</label><input type="text" value={stitchForm.description || ""} onChange={(e) => setStitchForm({ ...stitchForm, description: e.target.value })} className={inputCls} placeholder="Service description" /></div>
      </div>
      <div className="flex gap-3 mt-2">
        <button onClick={saveStitch} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowStitchForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  const renderFeatureForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingFeature ? "Edit Feature" : "New Feature"}</h3>
        <button onClick={() => setShowFeatureForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div><label className={labelCls}>Label</label><input type="text" value={featureForm.label || ""} onChange={(e) => setFeatureForm({ ...featureForm, label: e.target.value })} className={inputCls} placeholder="e.g. Premium Quality" /></div>
        <div><label className={labelCls}>Icon</label>
          <select value={featureForm.icon || "ShoppingBag"} onChange={(e) => setFeatureForm({ ...featureForm, icon: e.target.value })} className={inputCls}>
            <option value="ShoppingBag">Shopping Bag</option>
            <option value="Scissors">Scissors</option>
            <option value="ShieldCheck">Shield Check</option>
            <option value="Truck">Truck</option>
            <option value="Star">Star</option>
            <option value="Heart">Heart</option>
            <option value="Clock">Clock</option>
            <option value="Package">Package</option>
          </select>
        </div>
        <div className="sm:col-span-2"><label className={labelCls}>Description</label><input type="text" value={featureForm.desc || ""} onChange={(e) => setFeatureForm({ ...featureForm, desc: e.target.value })} className={inputCls} placeholder="e.g. Best fabrics and craftsmanship" /></div>
        <div><label className={labelCls}>Order</label><input type="number" value={featureForm.order ?? 0} onChange={(e) => setFeatureForm({ ...featureForm, order: parseInt(e.target.value) || 0 })} className={inputCls} /></div>
      </div>
      <div className="flex gap-3 mt-2">
        <button onClick={saveFeature} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowFeatureForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  const renderReviewForm = () => (
    <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#0B1D3A]">{editingReview ? "Edit Review" : "New Review"}</h3>
        <button onClick={() => setShowReviewForm(false)}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <div><label className={labelCls}>Customer Name</label><input type="text" value={reviewForm.name || ""} onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })} className={inputCls} placeholder="e.g. Ahmed K." /></div>
        <div><label className={labelCls}>Date</label><input type="text" value={reviewForm.date || ""} onChange={(e) => setReviewForm({ ...reviewForm, date: e.target.value })} className={inputCls} placeholder="e.g. 2 weeks ago" /></div>
        <div><label className={labelCls}>Rating (1-5)</label>
          <select value={reviewForm.rating || 5} onChange={(e) => setReviewForm({ ...reviewForm, rating: parseInt(e.target.value) })} className={inputCls}>
            {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} Star{n > 1 ? "s" : ""}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2"><label className={labelCls}>Review Text</label><textarea value={reviewForm.text || ""} onChange={(e) => setReviewForm({ ...reviewForm, text: e.target.value })} rows={3} className={inputCls} placeholder="Customer review..." /></div>
      </div>
      <div className="flex gap-3 mt-2">
        <button onClick={saveReview} className={btnCls}><Save className="w-4 h-4 inline mr-1.5" /> Save</button>
        <button onClick={() => setShowReviewForm(false)} className={btnOutline}>Cancel</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {confirm && <ConfirmModal open title={confirm.title} message={confirm.message} onConfirm={confirm.onConfirm} onClose={() => setConfirm(null)} />}

      {/* Sidebar */}
      <div className={`${sidebarOpen ? "w-64" : "w-16"} bg-[#0B1D3A] text-white flex flex-col transition-all duration-300 fixed h-full z-30`}>
        <div className="flex items-center gap-3 p-4 border-b border-white/10">
          <ShoppingBag className="w-6 h-6 text-[#C9A84C] shrink-0" />
          {sidebarOpen && <span className="text-base font-bold truncate">FaizTailor</span>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto text-white/60 hover:text-white"><ChevronDown className={`w-4 h-4 transition-transform ${sidebarOpen ? "rotate-0" : "-rotate-90"}`} /></button>
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {sidebarItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActiveSection(id)}
              className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeSection === id ? "bg-[#C9A84C]/20 text-[#C9A84C]" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
              <Icon className="w-4 h-4 shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all">
            <LogOut className="w-4 h-4" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-16"}`}>
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-lg font-bold text-[#0B1D3A]">{sidebarItems.find(s => s.id === activeSection)?.label || "Dashboard"}</h1>
          <span className="text-sm text-gray-400">Welcome, Faiz!</span>
        </div>
        <div className="p-6">
          {/* OVERVIEW */}
          {activeSection === "overview" && (
            <div>
              <h2 className="text-2xl font-bold text-[#0B1D3A] mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {stats.map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <div className={`w-10 h-10 ${color} rounded-xl flex items-center justify-center mb-3`}><Icon className="w-5 h-5 text-white" /></div>
                    <p className="text-2xl font-bold text-[#0B1D3A]">{value}</p>
                    <p className="text-sm text-gray-500">{label}</p>
                  </div>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-[#0B1D3A] mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => setActiveSection("products")} className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-left"><Package className="w-5 h-5 text-[#C9A84C] mb-2" /><p className="text-sm font-medium">Manage Products</p></button>
                    <button onClick={() => setActiveSection("hero")} className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-left"><Image className="w-5 h-5 text-[#C9A84C] mb-2" /><p className="text-sm font-medium">Edit Hero</p></button>
                    <button onClick={() => setActiveSection("categories")} className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-left"><Layers className="w-5 h-5 text-[#C9A84C] mb-2" /><p className="text-sm font-medium">Categories</p></button>
                    <button onClick={() => setActiveSection("stitching")} className="p-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-left"><Shirt className="w-5 h-5 text-[#C9A84C] mb-2" /><p className="text-sm font-medium">Stitching</p></button>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-bold text-[#0B1D3A] mb-4">Live Preview</h3>
                  <p className="text-gray-500 text-sm mb-4">View your changes on the live site:</p>
                  <div className="flex gap-3">
                    <a href="/" target="_blank" className="flex items-center gap-2 text-sm text-[#C9A84C] font-medium hover:underline"><Eye className="w-4 h-4" /> View Homepage</a>
                    <a href="/products" target="_blank" className="flex items-center gap-2 text-sm text-[#C9A84C] font-medium hover:underline"><Eye className="w-4 h-4" /> View Products</a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {activeSection === "products" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Products ({products.length})</h2>
                <button onClick={() => openProductForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Product</button>
              </div>
              {showProductForm && renderProductForm()}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Image</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Category</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Price</th>
                        <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                          <td className="px-5 py-3"><div className="w-10 h-10 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(${p.img})` }} /></td>
                          <td className="px-5 py-3 text-sm font-medium text-gray-800">{p.name}</td>
                          <td className="px-5 py-3 text-sm text-gray-500 capitalize">{p.category}</td>
                          <td className="px-5 py-3 text-sm text-[#C9A84C] font-semibold">{p.price}</td>
                          <td className="px-5 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => openProductForm(p)} className="text-blue-500 hover:text-blue-700 p-1"><Edit3 className="w-4 h-4" /></button>
                              <button onClick={() => setConfirm({ title: "Delete Product?", message: "This cannot be undone.", onConfirm: () => { store.remove("products", p.id); showToast("Product deleted"); } })} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {products.length === 0 && <tr><td colSpan={5} className="text-center py-8 text-gray-400 text-sm">No products yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* HERO */}
          {activeSection === "hero" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Hero Slides ({heroSlides.length})</h2>
                <button onClick={() => openHeroForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Slide</button>
              </div>
              {showHeroForm && renderHeroForm()}
              <div className="grid gap-4">
                {heroSlides.sort((a, b) => a.order - b.order).map((slide) => (
                  <div key={slide.id} className="bg-white rounded-2xl shadow-sm border overflow-hidden flex">
                    <div className="w-48 shrink-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.img})` }} />
                    <div className="flex-1 p-5">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-[#0B1D3A]">{slide.title}</h3>
                          <p className="text-sm text-gray-500 mt-1">{slide.subtitle}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                            <span>CTA: {slide.cta}</span>
                            <span>Link: {slide.link}</span>
                            <span>Order: {slide.order}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => openHeroForm(slide)} className="text-blue-500 hover:text-blue-700 p-1"><Edit3 className="w-4 h-4" /></button>
                          <button onClick={() => setConfirm({ title: "Delete Hero Slide?", message: "This slide will be removed from the homepage.", onConfirm: () => { store.remove("hero", slide.id); showToast("Hero slide deleted"); } })} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {heroSlides.length === 0 && <div className="text-center py-8 text-gray-400 text-sm bg-white rounded-2xl border">No hero slides yet</div>}
              </div>
            </div>
          )}

          {/* CATEGORIES */}
          {activeSection === "categories" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Categories ({categories.length})</h2>
                <button onClick={() => openCatForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Category</button>
              </div>
              {showCatForm && renderCatForm()}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Image</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Name</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Items</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Order</th>
                        <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categories.sort((a, b) => a.order - b.order).map((c) => (
                        <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                          <td className="px-5 py-3"><div className="w-10 h-10 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(${c.img})` }} /></td>
                          <td className="px-5 py-3 text-sm font-medium text-gray-800">{c.name}</td>
                          <td className="px-5 py-3 text-sm text-gray-500">{c.items}</td>
                          <td className="px-5 py-3 text-sm text-gray-500">{c.order}</td>
                          <td className="px-5 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => openCatForm(c)} className="text-blue-500 hover:text-blue-700 p-1"><Edit3 className="w-4 h-4" /></button>
                              <button onClick={() => setConfirm({ title: "Delete Category?", message: "This category will be removed from the homepage.", onConfirm: () => { store.remove("categories", c.id); showToast("Category deleted"); } })} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {categories.length === 0 && <tr><td colSpan={5} className="text-center py-8 text-gray-400 text-sm">No categories yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* STITCHING */}
          {activeSection === "stitching" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Stitching Services ({stitchingServices.length})</h2>
                <button onClick={() => openStitchForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Service</button>
              </div>
              {showStitchForm && renderStitchForm()}
              <div className="bg-white rounded-2xl shadow-sm overflow-hidden border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/50">
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Service</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Price</th>
                        <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase">Description</th>
                        <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stitchingServices.map((s) => (
                        <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                          <td className="px-5 py-3 text-sm font-medium text-gray-800">{s.label}</td>
                          <td className="px-5 py-3 text-sm text-[#C9A84C] font-semibold">{s.price}</td>
                          <td className="px-5 py-3 text-sm text-gray-500">{s.description}</td>
                          <td className="px-5 py-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => openStitchForm(s)} className="text-blue-500 hover:text-blue-700 p-1"><Edit3 className="w-4 h-4" /></button>
                              <button onClick={() => setConfirm({ title: "Delete Service?", message: "This stitching service will be removed.", onConfirm: () => { store.remove("stitching", s.id); showToast("Service deleted"); } })} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {stitchingServices.length === 0 && <tr><td colSpan={4} className="text-center py-8 text-gray-400 text-sm">No services yet</td></tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* FEATURES */}
          {activeSection === "features" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Features ({features.length})</h2>
                <button onClick={() => openFeatureForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Feature</button>
              </div>
              {showFeatureForm && renderFeatureForm()}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.sort((a, b) => a.order - b.order).map((f) => (
                  <div key={f.id} className="bg-white rounded-2xl p-5 shadow-sm border relative group">
                    <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openFeatureForm(f)} className="text-blue-500 hover:text-blue-700 p-1 bg-white rounded-lg shadow"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setConfirm({ title: "Delete Feature?", message: "This feature will be removed from the homepage.", onConfirm: () => { store.remove("features", f.id); showToast("Feature deleted"); } })} className="text-red-400 hover:text-red-600 p-1 bg-white rounded-lg shadow"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    <p className="text-lg font-bold text-[#0B1D3A]">{f.label}</p>
                    <p className="text-sm text-gray-500 mt-1">{f.desc}</p>
                    <p className="text-xs text-gray-400 mt-2">Icon: {f.icon} - Order: {f.order}</p>
                  </div>
                ))}
                {features.length === 0 && <div className="col-span-full text-center py-8 text-gray-400 text-sm bg-white rounded-2xl border">No features yet</div>}
              </div>
            </div>
          )}

          {/* REVIEWS */}
          {activeSection === "reviews" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-[#0B1D3A]">Reviews ({reviews.length})</h2>
                <button onClick={() => openReviewForm()} className="flex items-center gap-2 bg-[#C9A84C] text-[#0B1D3A] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#d4b85a] transition-all text-sm"><Plus className="w-4 h-4" /> Add Review</button>
              </div>
              {showReviewForm && renderReviewForm()}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((r) => (
                  <div key={r.id} className="bg-white rounded-2xl p-5 shadow-sm border relative group">
                    <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openReviewForm(r)} className="text-blue-500 hover:text-blue-700 p-1 bg-white rounded-lg shadow"><Edit3 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => setConfirm({ title: "Delete Review?", message: "This review will be removed from the homepage.", onConfirm: () => { store.remove("reviews", r.id); showToast("Review deleted"); } })} className="text-red-400 hover:text-red-600 p-1 bg-white rounded-lg shadow"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />)}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">&ldquo;{r.text}&rdquo;</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-[#0B1D3A]">- {r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                  </div>
                ))}
                {reviews.length === 0 && <div className="col-span-full text-center py-8 text-gray-400 text-sm bg-white rounded-2xl border">No reviews yet</div>}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {activeSection === "settings" && (
            <div>
              <h2 className="text-2xl font-bold text-[#0B1D3A] mb-6">Settings</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border">
                  <h3 className="font-bold text-[#0B1D3A] mb-4 flex items-center gap-2"><Download className="w-4 h-4" /> Export Data</h3>
                  <p className="text-sm text-gray-500 mb-4">Download all admin data as JSON backup.</p>
                  <button onClick={handleExport} className={btnGold}><Download className="w-4 h-4 inline mr-1.5" /> Export Backup</button>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border">
                  <h3 className="font-bold text-[#0B1D3A] mb-4 flex items-center gap-2"><Upload className="w-4 h-4" /> Import Data</h3>
                  <p className="text-sm text-gray-500 mb-4">Paste a JSON backup to restore data.</p>
                  <textarea value={importText} onChange={(e) => setImportText(e.target.value)} rows={4} className={`${inputCls} mb-3 font-mono text-xs`} placeholder='{"products":[...]}' />
                  <button onClick={handleImport} className={btnCls} disabled={!importText}><Upload className="w-4 h-4 inline mr-1.5" /> Import</button>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-100">
                  <h3 className="font-bold text-red-600 mb-4 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Danger Zone</h3>
                  <p className="text-sm text-gray-500 mb-4">Reset all data to default values. This cannot be undone!</p>
                  <button onClick={handleReset} className="bg-red-500 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-red-600 transition-all text-sm"><RefreshCw className="w-4 h-4 inline mr-1.5" /> Reset to Defaults</button>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border">
                  <h3 className="font-bold text-[#0B1D3A] mb-4 flex items-center gap-2"><Copy className="w-4 h-4" /> Quick Reference</h3>
                  <ul className="text-sm text-gray-500 space-y-2">
                    <li><strong>WhatsApp:</strong> 0315-2267487</li>
                    <li><strong>Admin Email:</strong> faiz@tailor.com</li>
                    <li><strong>Logo Text:</strong> FaizTailor</li>
                    <li className="mt-3"><strong>Pages:</strong></li>
                    <li><a href="/" target="_blank" className="text-[#C9A84C] hover:underline">/ - Homepage</a></li>
                    <li><a href="/products" target="_blank" className="text-[#C9A84C] hover:underline">/products - Products</a></li>
                    <li><a href="/stitching" target="_blank" className="text-[#C9A84C] hover:underline">/stitching - Stitching</a></li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
