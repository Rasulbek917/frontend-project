import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import { Order } from "../types/order";

const STAGES = [
  { key: "CONFIRMED", label: "Tasdiqlandi", emoji: "✅" },
  { key: "PREPARING", label: "Tayyorlanmoqda", emoji: "👨‍🍳" },
  { key: "READY", label: "Tayyor", emoji: "🍔" },
  { key: "DELIVERING", label: "Yetkazilmoqda", emoji: "🛵" },
  { key: "COMPLETED", label: "Bajarildi", emoji: "✅" },
];

export default function OrderStatusPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    let stop = false;
    async function poll() {
      const o = await api<Order>(`/orders/${orderId}`);
      if (stop) return;
      setOrder(o);
      if (o.status === "COMPLETED") {
        navigate(`/rating/${orderId}`);
        return;
      }
      if (o.status === "REJECTED" || o.status === "CANCELLED") return;
      setTimeout(poll, 4000);
    }
    poll();
    return () => {
      stop = true;
    };
  }, [orderId, navigate]);

  if (!order) return null;

  if (order.status === "REJECTED") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <div className="text-5xl mb-4">❌</div>
        <p className="text-lg font-semibold">Afsuski, buyurtmangiz qabul qilinmadi</p>
        <button onClick={() => navigate("/")} className="mt-6 bg-brand-500 text-white rounded-xl2 px-6 py-3 font-semibold">
          Bosh sahifaga
        </button>
      </div>
    );
  }

  const currentIndex = STAGES.findIndex((s) => s.key === order.status);

  return (
    <div className="min-h-screen flex flex-col px-6 pt-10">
      <h1 className="font-display font-bold text-xl text-center mb-1">Buyurtma #{order.orderNumber}</h1>
      <p className="text-center text-char/50 text-sm mb-10">Holatni kuzatib boring</p>

      <div className="space-y-6">
        {STAGES.map((s, i) => {
          const done = currentIndex >= i;
          return (
            <div key={s.key} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                  done ? "bg-brand-500 text-white" : "bg-brand-50 text-char/30"
                }`}
              >
                {s.emoji}
              </div>
              <span className={done ? "font-semibold" : "text-char/40"}>{s.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
