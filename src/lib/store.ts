// @ts-nocheck
import { db } from "./firebase";
import {
  collection, doc, getDocs, setDoc, deleteDoc, onSnapshot,
} from "firebase/firestore";

export type Product = { id: string; name: string; price: string; category: string; img: string; description: string; createdAt: string; };
export type HeroSlide = { id: string; title: string; subtitle: string; cta: string; link: string; img: string; order: number; };
export type Category = { id: string; name: string; href: string; img: string; items: string; order: number; };
export type StitchingService = { id: string; label: string; price: string; description: string; };
export type Feature = { id: string; label: string; desc: string; icon: string; order: number; };
export type Review = { id: string; name: string; text: string; rating: number; date: string; };

type Collection = "products" | "hero" | "categories" | "stitching" | "features" | "reviews";

const STORAGE_KEY = "faiztailor_data";

const defaults: Record<Collection, any[]> = {
  products: [
    { id: "p1", name: "Black Bosky Linen Shalwar Kameez", price: "PKR 15,500", category: "men", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80", description: "Premium linen fabric with modern fit", createdAt: new Date().toISOString() },
    { id: "p2", name: "White Egyptian Kurta Pajama", price: "PKR 18,500", category: "men", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80", description: "Egyptian cotton kurta pajama set", createdAt: new Date().toISOString() },
    { id: "p3", name: "Embroidered Lawn Suit 3PC", price: "PKR 12,500", category: "women", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=400&q=80", description: "Hand-embroidered lawn suit", createdAt: new Date().toISOString() },
  ],
  hero: [
    { id: "h1", title: "Men's Wear", subtitle: "Effortless essentials. Timeless style.", cta: "Shop Now", link: "/products/men", img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=1200&q=80", order: 0 },
    { id: "h2", title: "Women's Wear", subtitle: "Comfort you'll love. Style you'll own.", cta: "Shop Now", link: "/products/women", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=1200&q=80", order: 1 },
  ],
  categories: [
    { id: "c1", name: "Men's Eastern", href: "/products/men", img: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80", items: "Shalwar Kameez · Kurta · Sherwani", order: 0 },
    { id: "c2", name: "Men's Western", href: "/products/men", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80", items: "Suits · Blazers · Shirts", order: 1 },
    { id: "c3", name: "Women's Eastern", href: "/products/women", img: "https://images.unsplash.com/photo-1618354691792-d1d42acfd860?w=600&q=80", items: "Suits · Kurtis · Lehengas", order: 2 },
    { id: "c4", name: "Women's Western", href: "/products/women", img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80", items: "Co-ords · Dresses · Tops", order: 3 },
  ],
  stitching: [
    { id: "s1", label: "Shalwar Kameez", price: "from PKR 1,500", description: "Classic shalwar kameez stitching" },
    { id: "s2", label: "3-Piece Suit", price: "from PKR 3,500", description: "Complete 3-piece suit stitching" },
    { id: "s3", label: "Sherwani", price: "from PKR 5,000", description: "Premium sherwani stitching" },
    { id: "s4", label: "Waistcoat", price: "from PKR 1,000", description: "Custom waistcoat stitching" },
    { id: "s5", label: "Women Suit", price: "from PKR 2,000", description: "Women's suit stitching" },
    { id: "s6", label: "Lehenga", price: "from PKR 4,000", description: "Lehenga stitching with embroidery" },
  ],
  features: [
    { id: "f1", label: "Premium Quality", desc: "Best fabrics & craftsmanship", icon: "ShoppingBag", order: 0 },
    { id: "f2", label: "Expert Stitching", desc: "Perfect tailored fit", icon: "Scissors", order: 1 },
    { id: "f3", label: "100% Guarantee", desc: "Quality & satisfaction", icon: "ShieldCheck", order: 2 },
    { id: "f4", label: "Free Delivery", desc: "Across the city", icon: "Truck", order: 3 },
  ],
  reviews: [
    { id: "r1", name: "Ahmed K.", text: "Best tailor in town! The sherwani fit was absolutely perfect.", rating: 5, date: "2 weeks ago" },
    { id: "r2", name: "Sana T.", text: "Beautiful Pakistani suits with amazing embroidery.", rating: 5, date: "1 month ago" },
    { id: "r3", name: "Bilal A.", text: "Great stitching service. Very professional and timely delivery.", rating: 5, date: "3 weeks ago" },
  ],
};

function loadLocal(): Record<Collection, any[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return { ...defaults };
}

function saveLocal(data: Record<Collection, any[]>) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

// Sync state
let data = loadLocal();
const listeners = new Set<() => void>();
let firestoreReady = false;
let unsubscribers: (() => void)[] = [];

function notify() { listeners.forEach((fn) => fn()); }

// Load data from Firestore on init
async function initFirestore() {
  try {
    for (const key of Object.keys(defaults) as Collection[]) {
      const snap = await getDocs(collection(db, key));
      if (!snap.empty) {
        data[key] = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any));
      } else {
        // Seed defaults
        for (const item of defaults[key]) {
          await setDoc(doc(db, key, item.id), item);
        }
        data[key] = [...defaults[key]];
      }
    }
    saveLocal(data);
    firestoreReady = true;
    notify();
  } catch (e) {
    // Firestore unavailable — use localStorage data
    firestoreReady = false;
  }
}

// Subscribe to real-time Firestore updates
function subscribeFirestore() {
  unsubscribers.forEach((u) => u());
  unsubscribers = [];
  for (const key of Object.keys(defaults) as Collection[]) {
    const unsub = onSnapshot(
      collection(db, key),
      (snap) => {
        data[key] = snap.docs.map((d) => ({ id: d.id, ...d.data() } as any));
        saveLocal(data);
        notify();
      },
      () => {} // ignore errors
    );
    unsubscribers.push(unsub);
  }
}

// Start Firestore sync
initFirestore().then(() => subscribeFirestore());

export const store = {
  get<T>(key: Collection): T[] {
    return data[key] as T[];
  },
  set<T>(key: Collection, items: T[]) {
    data[key] = items as any[];
    saveLocal(data);
    notify();
  },
  add<T extends { id: string }>(key: Collection, item: T) {
    data[key] = [item as any, ...data[key]];
    saveLocal(data);
    notify();
    if (firestoreReady) setDoc(doc(db, key, item.id), item as any).catch(() => {});
  },
  update<T>(key: Collection, id: string, updates: Partial<T>) {
    data[key] = data[key].map((item: any) =>
      item.id === id ? { ...item, ...updates } : item
    ) as any;
    saveLocal(data);
    notify();
    if (firestoreReady) setDoc(doc(db, key, id), updates as any, { merge: true }).catch(() => {});
  },
  remove(key: Collection, id: string) {
    data[key] = data[key].filter((item: any) => item.id !== id);
    saveLocal(data);
    notify();
    if (firestoreReady) deleteDoc(doc(db, key, id)).catch(() => {});
  },
  subscribe(cb: () => void) {
    listeners.add(cb);
    return () => { listeners.delete(cb); };
  },
  exportAll() { return JSON.stringify(data, null, 2); },
  importAll(json: string) {
    try {
      const parsed = JSON.parse(json);
      data = { ...defaults, ...parsed };
      saveLocal(data);
      notify();
      return true;
    } catch { return false; }
  },
  resetAll() {
    data = { ...defaults };
    saveLocal(data);
    notify();
  },
};
