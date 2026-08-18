import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { Product, useCartStore } from "../store/cartStore";
import BannerSlider from "../components/BannerSlider";
import CategoryTabs from "../components/CategoryTabs";
import ProductCard from "../components/ProductCard";
import CartBar from "../components/CartBar";

export default function HomePage() {
  const navigate = useNavigate();
  const [banners, setBanners] = useState<{ id: string; imageUrl: string }[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [ordering, setOrdering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const asOrderItems = useCartStore((s) => s.asOrderItems);
  const clearCart = useCartStore((s) => s.clear);

  useEffect(() => {
    Promise.all([
      api<{ id: string; imageUrl: string }[]>("/banners"),
      api<{ id: string; name: string }[]>("/categories"),
    ])
      .then(([b, c]) => {
        setBanners(b);
        setCategories(c);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  // Kategoriya yoki qidiruv o'zgarganda mahsulotlarni real-time qayta yuklaymiz
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeCategory !== "ALL") params.set("category", activeCategory);
    if (search.trim()) params.set("search", search.trim());

    const t = setTimeout(() => {
      api<Product[]>(`/products?${params.toString()}`)
        .then(setProducts)
        .catch((e) => setError(e.message));
    }, 200); // debounce — real-time qidiruv, lekin har harfda so'rov yubormaslik uchun
    return () => clearTimeout(t);
  }, [activeCategory, search]);

  async function handleOrder() {
    setOrdering(true);
    setError(null);
    try {
      const order = await api<{ id: string }>("/orders", {
        method: "POST",
        body: JSON.stringify({ items: asOrderItems() }),
      });
      clearCart();
      navigate(`/order-summary/${order.id}`);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setOrdering(false);
    }
  }

  return (
    <div className="pb-28">
      <div className="px-4 pt-5 pb-2">
        <h1 className="font-display font-bold text-2xl text-brand-600">707 GAMBURGER</h1>
      </div>

      <div className="px-4 pb-3">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-char/40">🔎</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mahsulot qidirish..."
            className="w-full bg-white rounded-xl py-3 pl-10 pr-4 text-sm shadow-sm shadow-brand-900/5 outline-none focus:ring-2 focus:ring-brand-400"
          />
        </div>
      </div>

      <BannerSlider banners={banners} />
      <CategoryTabs categories={categories} active={activeCategory} onSelect={setActiveCategory} />

      {error && <p className="px-4 text-sm text-red-500">{error}</p>}

      {loading ? (
        <div className="grid grid-cols-2 gap-3 px-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-52 rounded-xl2 bg-white skeleton" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="px-4 py-16 text-center text-char/50">
          <div className="text-4xl mb-2">🍔</div>
          Hech narsa topilmadi
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 px-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <CartBar onOrder={handleOrder} loading={ordering} />
    </div>
  );
}
