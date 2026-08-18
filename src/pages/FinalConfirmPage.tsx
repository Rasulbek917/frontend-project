import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { Order } from "../types/order";
import StepLayout from "../components/StepLayout";

export default function FinalConfirmPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Order>(`/orders/${orderId}`).then(setOrder);
  }, [orderId]);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      await api(`/orders/${orderId}/confirm`, { method: "POST" });
      navigate(`/status/${orderId}`);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (!order) return null;

  return (
    <StepLayout title="📦 BUYURTMANI TEKSHIRING">
      <div className="bg-white rounded-xl2 p-4 divide-y divide-brand-50 mb-4">
        {order.items.map((item) => (
          <div key={item.id} className="py-2 flex justify-between text-sm">
            <span>
              {item.name} <span className="text-char/40">× {item.quantity}</span>
            </span>
            <span className="font-semibold">{(item.price * item.quantity).toLocaleString("uz-UZ")} so'm</span>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl2 p-4 space-y-2 text-sm mb-4">
        <Row label="Jami summa" value={`${order.total.toLocaleString("uz-UZ")} so'm`} bold />
        <Row label="To'lov turi" value={order.paymentMethod === "CASH" ? "Qabul qilganda" : "Kartadan"} />
        <Row label="Telefon" value={order.phone ?? "—"} />
        <Row label="Ism" value={order.firstName ?? "—"} />
        <Row label="Familiya" value={order.lastName ?? "—"} />
      </div>

      {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

      <div className="space-y-3">
        <button
          disabled={busy}
          onClick={confirm}
          className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold active:scale-[0.98] transition-transform disabled:opacity-50"
        >
          ✅ TASDIQLASH
        </button>
        <button
          onClick={() => navigate(`/name/${orderId}`)}
          className="w-full bg-white text-char rounded-xl2 py-4 font-semibold"
        >
          ✏️ O'ZGARTIRISH
        </button>
      </div>
    </StepLayout>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-char/50">{label}</span>
      <span className={bold ? "font-bold text-brand-600" : "font-medium"}>{value}</span>
    </div>
  );
}
