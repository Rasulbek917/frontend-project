import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import StepLayout from "../components/StepLayout";

export default function LocationPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function saveLocation(latitude: number, longitude: number) {
    setBusy(true);
    setError(null);
    try {
      await api(`/orders/${orderId}/address`, {
        method: "POST",
        body: JSON.stringify({ latitude, longitude }),
      });
      navigate(`/phone/${orderId}`);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  function requestTelegramLocation() {
    const tg = (window as any).Telegram?.WebApp;
    // Telegram WebApp LocationManager (Bot API 8.0+). Mavjud bo'lmasa brauzer geolocation'ga tushamiz.
    if (tg?.LocationManager) {
      tg.LocationManager.init(() => {
        tg.LocationManager.getLocation((loc: any) => {
          if (loc) saveLocation(loc.latitude, loc.longitude);
          else setError("Location olinmadi. Ruxsat berilganini tekshiring.");
        });
      });
      return;
    }
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => saveLocation(pos.coords.latitude, pos.coords.longitude),
        () => setError("Location olinmadi. Ruxsat berilganini tekshiring.")
      );
    } else {
      setError("Bu qurilmada location xizmati mavjud emas.");
    }
  }

  return (
    <StepLayout title="📍 YETKAZIB BERISH MANZILI">
      <p className="text-char/60 text-sm mb-6">
        Buyurtmangizni tez va aniq yetkazib berishimiz uchun joylashuvingizni yuboring.
      </p>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <button
        disabled={busy}
        onClick={requestTelegramLocation}
        className="w-full bg-brand-500 text-white rounded-xl2 py-4 font-semibold active:scale-[0.98] transition-transform disabled:opacity-50"
      >
        📍 Joylashuvni yuborish
      </button>
    </StepLayout>
  );
}
