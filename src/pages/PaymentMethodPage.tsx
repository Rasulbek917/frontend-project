import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import StepLayout from "../components/StepLayout";

export default function PaymentMethodPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  async function choose(method: "CASH" | "CARD") {
    setBusy(true);
    await api(`/orders/${orderId}/payment-method`, {
      method: "POST",
      body: JSON.stringify({ method }),
    });
    setBusy(false);

    if (method === "CASH") {
      navigate(`/location/${orderId}`);
      return;
    }

    // CARD: to'lov provayderiga yo'naltiramiz. To'lov PAID bo'lgandan keyingina
    // davom etadi — bu yerda soddalashtirilgan checkout init qilinadi.
    try {
      const { checkoutUrl } = await api<{ checkoutUrl: string }>("/payments/card/init", {
        method: "POST",
        body: JSON.stringify({ orderId }),
      });
      const tg = (window as any).Telegram?.WebApp;
      tg?.openLink ? tg.openLink(checkoutUrl) : window.open(checkoutUrl, "_blank");
      // Webhook orqali PAID bo'lgach, foydalanuvchi shu sahifaga qaytib "Davom etish"ni bosadi
      navigate(`/location/${orderId}?awaitingPayment=1`);
    } catch (e: any) {
      alert(e.message);
    }
  }

  return (
    <StepLayout title="💳 TO'LOV USULINI TANLANG">
      <div className="space-y-3 mt-4">
        <button
          disabled={busy}
          onClick={() => choose("CASH")}
          className="w-full bg-white rounded-xl2 p-5 text-left flex items-center gap-4 shadow-sm shadow-brand-900/5 active:scale-[0.98] transition-transform disabled:opacity-50"
        >
          <span className="text-2xl">💵</span>
          <span className="font-semibold">QABUL QILGANDA TO'LASH</span>
        </button>
        <button
          disabled={busy}
          onClick={() => choose("CARD")}
          className="w-full bg-white rounded-xl2 p-5 text-left flex items-center gap-4 shadow-sm shadow-brand-900/5 active:scale-[0.98] transition-transform disabled:opacity-50"
        >
          <span className="text-2xl">💳</span>
          <span className="font-semibold">KARTADAN TO'LASH</span>
        </button>
      </div>
    </StepLayout>
  );
}
