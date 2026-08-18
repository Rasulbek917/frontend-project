import { Product, useCartStore } from "../store/cartStore";

export default function ProductCard({ product }: { product: Product }) {
  const qty = useCartStore((s) => s.quantities[product.id] ?? 0);
  const increment = useCartStore((s) => s.increment);
  const decrement = useCartStore((s) => s.decrement);

  return (
    <div className="bg-white rounded-xl2 p-3 shadow-sm shadow-brand-900/5 flex flex-col">
      <div className="aspect-square rounded-xl bg-brand-50 overflow-hidden mb-2">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-3xl">🍔</div>
        )}
      </div>
      <div className="font-semibold text-sm leading-tight line-clamp-2 min-h-[2.5rem]">{product.name}</div>
      <div className="text-brand-600 font-bold mt-1">{product.price.toLocaleString("uz-UZ")} so'm</div>

      <div className="mt-2">
        {qty === 0 ? (
          <button
            onClick={() => increment(product)}
            className="w-full py-2 rounded-lg bg-brand-500 text-white text-sm font-semibold active:scale-95 transition-transform"
          >
            + Qo'shish
          </button>
        ) : (
          <div className="flex items-center justify-between bg-brand-50 rounded-lg overflow-hidden">
            <button
              onClick={() => decrement(product)}
              className="w-9 h-9 text-brand-600 font-bold text-lg active:bg-brand-100"
            >
              −
            </button>
            <span className="font-bold">{qty}</span>
            <button
              onClick={() => increment(product)}
              className="w-9 h-9 text-brand-600 font-bold text-lg active:bg-brand-100"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
