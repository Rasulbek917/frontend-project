import { useCartStore } from "../store/cartStore";

export default function CartBar({ onOrder, loading }: { onOrder: () => void; loading?: boolean }) {
  const totalItems = useCartStore((s) => s.totalItems());
  const totalPrice = useCartStore((s) => s.totalPrice());

  if (totalItems === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 px-4 pb-4 pt-2 bg-gradient-to-t from-[#FFF8F2] via-[#FFF8F2] to-transparent">
      <button
        onClick={onOrder}
        disabled={loading}
        className="w-full bg-char text-white rounded-xl2 py-4 px-5 flex items-center justify-between shadow-lg shadow-char/20 active:scale-[0.98] transition-transform disabled:opacity-60"
      >
        <span className="font-semibold">
          🛒 ZAKAZ BERISH <span className="opacity-60 text-sm">({totalItems})</span>
        </span>
        <span className="font-bold">{totalPrice.toLocaleString("uz-UZ")} so'm</span>
      </button>
    </div>
  );
}
