import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { Order } from "../types/order";
import StepLayout from "../components/StepLayout";

export default function OrderSummaryPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Order>(`/orders/${orderId}`).then(setOrder);
  }, [orderId]);

  async function cancel() {
    setBusy(true);
    try {
      await api(`/orders/${orderId}/cancel`, { method: "POST" });
      navigate("/");
    } finally {
      setBusy(false);
    }
  }

  if (!order) return null;

  return (
    <StepLayout title="✅ ZAKAZ SAQLANDI" onBack={() => navigate("/")}>
      <p className="text-brand-600 font-semibold mb-1">📦 SIZNING BUYURTMANGIZ</p>
      <p className="text-char/50 text-sm mb-4">Buyurtma #{order.orderNumber}</p>

      <div className="bg-white rounded-xl2 p-4 divide-y divide-brand-50">
        {order.items.map((item) => (
          <div key={item.id} className="py-2 flex justify-between text-sm">
            <span>
              {item.name}
              <span className="text-char/40"> × {item.quantity}</span>
            </span>
            <span className="font-semibold">{(item.price * item.quantity).toLocaleString("uz-UZ")} so'm</span>
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4 px-1">
        <span className="font-display font-semibold text-lg">JAMI</span>
        <span className="font-display font-bold text-xl text-brand-600">
          {order.total.toLocaleString("uz-UZ")} so'm
        </span>
      </div>

      <div className="mt-8 space-y-3">
        <button
          onClick={() => navigate(`/payment/${order.id}`)}
          className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold active:scale-[0.98] transition-transform"
        >
          ✅ BUYURTMA BERISH
        </button>
        <button
          onClick={cancel}
          disabled={busy}
          className="w-full bg-white text-red-500 rounded-xl2 py-4 font-semibold disabled:opacity-50"
        >
          ❌ BUYURTMANI BEKOR QILISH
        </button>
      </div>
    </StepLayout>
  );
}
